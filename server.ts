import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;
const DB_PATH = path.join(process.cwd(), 'src', 'data', 'db.json');

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Helper to read database
function readDB() {
  try {
    if (!fs.existsSync(DB_PATH)) {
      return { projects: [], gallery: [], messages: [], profile: {} };
    }
    const data = fs.readFileSync(DB_PATH, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading DB:', err);
    return { projects: [], gallery: [], messages: [], profile: {} };
  }
}

// Helper to write database
function writeDB(data: any) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.error('Error writing DB:', err);
    return false;
  }
}

// Helper to send email via SMTP
async function sendMail(newMessage: any) {
  const host = process.env.SMTP_HOST;
  const port = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT, 10) : 587;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  // Default to user email from metadata if not explicitly configured
  const receiver = process.env.CONTACT_RECEIVER_EMAIL || 'fahimsworkinfo@gmail.com';

  if (!host || !user || !pass) {
    console.log('SMTP parameters are not fully configured. Email sending skipped.');
    return { status: 'not_configured', info: 'SMTP configuration is missing.' };
  }

  try {
    let transporterOptions: any;

    // Special transport handling for Gmail on cloud hosts like Render
    if (host.toLowerCase().includes('gmail') || user.toLowerCase().endsWith('@gmail.com')) {
      transporterOptions = {
        service: 'gmail',
        auth: {
          user,
          pass: pass.replace(/\s+/g, ''), // remove any accidental spaces in App Password
        },
        connectionTimeout: 15000,
        greetingTimeout: 15000,
        socketTimeout: 20000,
      };
    } else {
      transporterOptions = {
        host,
        port,
        secure: port === 465,
        auth: {
          user,
          pass,
        },
        connectionTimeout: 15000,
        greetingTimeout: 15000,
        socketTimeout: 20000,
        tls: {
          rejectUnauthorized: false
        }
      };
    }

    const transporter = nodemailer.createTransport(transporterOptions);

    const mailOptions = {
      from: `"${newMessage.name} via Portfolio" <${user}>`,
      to: receiver,
      replyTo: newMessage.email,
      subject: `[Portfolio Contact] ${newMessage.subject}`,
      text: `You have received a new message from your portfolio website contact portal:

Name: ${newMessage.name}
Email: ${newMessage.email}
Subject: ${newMessage.subject}
Date: ${newMessage.date}

Message Body:
-------------------------------------------
${newMessage.message}
-------------------------------------------

---
You can reply to this message directly by emailing ${newMessage.email}.`,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Mail successfully sent. Message ID:', info.messageId);
    return { status: 'sent', messageId: info.messageId };
  } catch (error: any) {
    console.error('Error in sendMail transporter:', error);
    return { status: 'error', error: error.message || String(error) };
  }
}

// REST APIs
// 1. Get entire database
app.get('/api/data', (req, res) => {
  res.json(readDB());
});

app.get('/api/projects', (req, res) => {
  const db = readDB();
  res.json(db.projects || []);
});

app.get('/api/gallery', (req, res) => {
  const db = readDB();
  res.json(db.gallery || []);
});

app.get('/api/messages', (req, res) => {
  const db = readDB();
  res.json(db.messages || []);
});

app.get('/api/profile', (req, res) => {
  const db = readDB();
  res.json(db.profile || {});
});

app.get('/api/skills', (req, res) => {
  const db = readDB();
  res.json(db.skills || []);
});

app.get('/api/languages', (req, res) => {
  const db = readDB();
  res.json(db.languages || []);
});

// 2. Projects CRUD
app.post('/api/projects', (req, res) => {
  const db = readDB();
  const newProject = {
    id: 'p-' + Date.now(),
    title: req.body.title || 'Untitled Project',
    description: req.body.description || '',
    category: req.body.category || 'infrastructure',
    tags: Array.isArray(req.body.tags) ? req.body.tags : [],
    image: req.body.image || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    github: req.body.github || '',
    liveUrl: req.body.liveUrl || '',
    bullets: Array.isArray(req.body.bullets) ? req.body.bullets : []
  };
  db.projects.push(newProject);
  writeDB(db);
  res.status(201).json(newProject);
});

app.put('/api/projects/:id', (req, res) => {
  const db = readDB();
  const index = db.projects.findIndex((p: any) => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Project not found' });
  }
  db.projects[index] = {
    ...db.projects[index],
    ...req.body,
    id: req.params.id // preserve ID
  };
  writeDB(db);
  res.json(db.projects[index]);
});

app.delete('/api/projects/:id', (req, res) => {
  const db = readDB();
  db.projects = db.projects.filter((p: any) => p.id !== req.params.id);
  writeDB(db);
  res.json({ success: true });
});

// 3. Gallery CRUD
app.post('/api/gallery', (req, res) => {
  const db = readDB();
  const newItem = {
    id: 'g-' + Date.now(),
    title: req.body.title || 'Untitled Image',
    description: req.body.description || '',
    category: req.body.category || 'work',
    imageUrl: req.body.imageUrl || 'https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&w=1000&q=80'
  };
  db.gallery.push(newItem);
  writeDB(db);
  res.status(201).json(newItem);
});

app.delete('/api/gallery/:id', (req, res) => {
  const db = readDB();
  db.gallery = db.gallery.filter((g: any) => g.id !== req.params.id);
  writeDB(db);
  res.json({ success: true });
});

// 4. Messages API (Contact Form)
app.post('/api/messages', async (req, res) => {
  const db = readDB();
  const newMessage = {
    id: 'msg-' + Date.now(),
    name: req.body.name || 'Anonymous',
    email: req.body.email || '',
    subject: req.body.subject || 'No Subject',
    message: req.body.message || '',
    date: new Date().toLocaleDateString(),
    read: false,
    emailStatus: 'pending',
    emailError: undefined as string | undefined
  };

  // Trigger send email
  const mailResult = await sendMail(newMessage);
  newMessage.emailStatus = mailResult.status;
  if (mailResult.error) {
    newMessage.emailError = mailResult.error;
  }

  db.messages.unshift(newMessage); // put on top
  writeDB(db);
  res.status(201).json(newMessage);
});

app.put('/api/messages/:id/read', (req, res) => {
  const db = readDB();
  const index = db.messages.findIndex((m: any) => m.id === req.params.id);
  if (index !== -1) {
    db.messages[index].read = true;
    writeDB(db);
    return res.json(db.messages[index]);
  }
  res.status(404).json({ error: 'Message not found' });
});

app.put('/api/messages/:id/toggle-hide', (req, res) => {
  const db = readDB();
  const index = db.messages.findIndex((m: any) => m.id === req.params.id);
  if (index !== -1) {
    db.messages[index].hidden = !db.messages[index].hidden;
    writeDB(db);
    return res.json(db.messages[index]);
  }
  res.status(404).json({ error: 'Message not found' });
});

app.delete('/api/messages/:id', (req, res) => {
  const db = readDB();
  db.messages = db.messages.filter((m: any) => m.id !== req.params.id);
  writeDB(db);
  res.json({ success: true });
});

// 5. Profile Update
app.post('/api/profile', (req, res) => {
  const db = readDB();
  db.profile = {
    ...db.profile,
    ...req.body
  };
  writeDB(db);
  res.json(db.profile);
});

// Resume PDF Upload
app.post('/api/resume/upload', (req, res) => {
  const db = readDB();
  db.profile = {
    ...db.profile,
    customPdfBase64: req.body.pdfBase64,
    customPdfFilename: req.body.filename || 'resume.pdf'
  };
  writeDB(db);
  res.json({ success: true, profile: db.profile });
});

app.delete('/api/resume/upload', (req, res) => {
  const db = readDB();
  if (db.profile) {
    delete db.profile.customPdfBase64;
    delete db.profile.customPdfFilename;
  }
  writeDB(db);
  res.json({ success: true, profile: db.profile });
});

// 6. Skills CRUD
app.post('/api/skills', (req, res) => {
  const db = readDB();
  if (!db.skills) db.skills = [];
  const newSkill = {
    id: 's-' + Date.now(),
    name: req.body.name || 'New Skill',
    level: typeof req.body.level === 'number' ? req.body.level : parseInt(req.body.level) || 80,
    category: req.body.category || 'Oracle Database Administration'
  };
  db.skills.push(newSkill);
  writeDB(db);
  res.status(201).json(newSkill);
});

app.put('/api/skills/:id', (req, res) => {
  const db = readDB();
  if (!db.skills) db.skills = [];
  const index = db.skills.findIndex((s: any) => s.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Skill not found' });
  }
  db.skills[index] = {
    ...db.skills[index],
    name: req.body.name || db.skills[index].name,
    level: typeof req.body.level === 'number' ? req.body.level : parseInt(req.body.level) || db.skills[index].level,
    category: req.body.category || db.skills[index].category,
    id: req.params.id // preserve ID
  };
  writeDB(db);
  res.json(db.skills[index]);
});

app.delete('/api/skills/:id', (req, res) => {
  const db = readDB();
  if (!db.skills) db.skills = [];
  db.skills = db.skills.filter((s: any) => s.id !== req.params.id);
  writeDB(db);
  res.json({ success: true });
});

// 7. Languages CRUD
app.post('/api/languages', (req, res) => {
  const db = readDB();
  if (!db.languages) db.languages = [];
  const newLang = {
    id: 'lang-' + Date.now(),
    name: req.body.name || 'New Language',
    readRate: req.body.readRate || 'rookie',
    writeRate: req.body.writeRate || 'rookie',
    speakingRate: req.body.speakingRate || 'rookie'
  };
  db.languages.push(newLang);
  writeDB(db);
  res.status(201).json(newLang);
});

app.put('/api/languages/:id', (req, res) => {
  const db = readDB();
  if (!db.languages) db.languages = [];
  const index = db.languages.findIndex((l: any) => l.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Language not found' });
  }
  db.languages[index] = {
    ...db.languages[index],
    name: req.body.name || db.languages[index].name,
    readRate: req.body.readRate || db.languages[index].readRate,
    writeRate: req.body.writeRate || db.languages[index].writeRate,
    speakingRate: req.body.speakingRate || db.languages[index].speakingRate,
    id: req.params.id // preserve ID
  };
  writeDB(db);
  res.json(db.languages[index]);
});

app.delete('/api/languages/:id', (req, res) => {
  const db = readDB();
  if (!db.languages) db.languages = [];
  db.languages = db.languages.filter((l: any) => l.id !== req.params.id);
  writeDB(db);
  res.json({ success: true });
});

// Vite Middleware Integration
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
