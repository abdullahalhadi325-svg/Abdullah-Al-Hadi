import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import fs from "fs";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import multer from "multer";
import archiver from "archiver";

const db = new Database("database.sqlite");
const JWT_SECRET = process.env.JWT_SECRET || "hadi-secret-key-123";

// Ensure uploads directory exists
const UPLOADS_DIR = path.join(process.cwd(), "uploads");
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR);
}

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOADS_DIR);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS founder (
    id INTEGER PRIMARY KEY,
    name TEXT,
    titles TEXT,
    profession TEXT,
    education TEXT,
    about TEXT,
    profile_image TEXT
  );

  CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    description TEXT,
    cover_image TEXT,
    content TEXT,
    display_order INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS blogs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    content TEXT,
    image TEXT,
    category_id INTEGER,
    is_founder_blog INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(category_id) REFERENCES categories(id)
  );

  CREATE TABLE IF NOT EXISTS social_links (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    platform TEXT,
    value TEXT,
    icon TEXT
  );

  CREATE TABLE IF NOT EXISTS media (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    filename TEXT,
    url TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    profession TEXT,
    category TEXT,
    message TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

  // Seed initial data if empty
const founderCount = db.prepare("SELECT COUNT(*) as count FROM founder").get() as { count: number };
if (founderCount.count === 0) {
  db.prepare(`
    INSERT INTO founder (id, name, titles, profession, education, about, profile_image)
    VALUES (1, 'Abdullah Al Hadi', 'Developer, Teacher', 'Developer, Teacher', 'Student', 'I am interested in technology, learning software development, ethical hacking, and teaching others. I focus on building practical solutions and sharing knowledge with the community.', 'https://picsum.photos/seed/hadi/400/400')
  `).run();

  const initialCategories = [
    [
      'Developer', 
      'Building professional web and mobile applications with modern frameworks.', 
      'https://picsum.photos/seed/dev/800/600', 
      'As a developer, I specialize in creating high-performance, scalable web applications. My expertise includes React, Node.js, and various database technologies. I focus on writing clean, maintainable code and delivering exceptional user experiences.'
    ],
    [
      'Ethical Hacker', 
      'Cybersecurity specialist focused on network protection and vulnerability assessment.', 
      'https://picsum.photos/seed/hacker/800/600', 
      'In the realm of cybersecurity, I practice ethical hacking to identify and fix security vulnerabilities. I perform penetration testing, security audits, and implement robust defense mechanisms to protect digital assets from malicious attacks.'
    ],
    [
      'Programmer', 
      'Logic and algorithm specialist solving complex problems through code.', 
      'https://picsum.photos/seed/prog/800/600', 
      'Programming is about more than just writing code; it is about solving problems efficiently. I excel in algorithmic thinking and data structures, using languages like Python, C++, and JavaScript to build complex logic and automated systems.'
    ],
    [
      'Teacher', 
      'Educating and mentoring the next generation of technology enthusiasts.', 
      'https://picsum.photos/seed/teach/800/600', 
      'Teaching is my passion. I break down complex technical concepts into easy-to-understand lessons. I have mentored hundreds of students in web development, programming, and cybersecurity, helping them launch their careers in tech.'
    ],
    [
      'Graphics Designer', 
      'Visual communication expert creating impactful digital and print designs.', 
      'https://picsum.photos/seed/design/800/600', 
      'I combine creativity with technical skill to produce stunning visual content. From branding and logos to UI/UX design, I ensure that every visual element communicates the right message and resonates with the target audience.'
    ],
    [
      'Photo & Video Editor', 
      'Professional post-production services for cinematic and commercial content.', 
      'https://picsum.photos/seed/edit/800/600', 
      'I bring stories to life through professional photo and video editing. Using industry-standard tools like Adobe Premiere Pro and Photoshop, I handle color grading, sound design, and visual effects to deliver high-quality final products.'
    ]
  ];

  const insertCat = db.prepare("INSERT INTO categories (title, description, cover_image, content) VALUES (?, ?, ?, ?)");
  initialCategories.forEach(cat => insertCat.run(cat));

  const initialSocials = [
    ['Phone', '01723257754', 'phone'],
    ['WhatsApp', 'https://wa.me/8801723257754', 'message-circle'],
    ['Facebook', 'https://www.facebook.com/share/1DZitFen65/', 'facebook'],
    ['Instagram', 'https://www.instagram.com/abdullahalhadis', 'instagram'],
    ['Email', 'abdullahalhadi325@gmail.com', 'mail']
  ];
  const insertSocial = db.prepare("INSERT INTO social_links (platform, value, icon) VALUES (?, ?, ?)");
  initialSocials.forEach(social => insertSocial.run(social));
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(cookieParser());
  app.use("/uploads", express.static(UPLOADS_DIR));

  // Auth Middleware
  const authenticate = (req: any, res: any, next: any) => {
    const token = req.cookies.admin_token;
    if (!token) return res.status(401).json({ error: "Unauthorized" });
    try {
      jwt.verify(token, JWT_SECRET);
      next();
    } catch (err) {
      res.status(401).json({ error: "Invalid token" });
    }
  };

  // Media Endpoints
  app.get("/api/media", (req, res) => {
    const media = db.prepare("SELECT * FROM media ORDER BY created_at DESC").all();
    res.json(media);
  });

  app.post("/api/media/upload", authenticate, upload.single("file"), (req, res) => {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });
    const url = `/uploads/${req.file.filename}`;
    const result = db.prepare("INSERT INTO media (filename, url) VALUES (?, ?)").run(req.file.filename, url);
    res.json({ id: result.lastInsertRowid, url });
  });

  app.delete("/api/media/:id", authenticate, (req, res) => {
    const { id } = req.params;
    const media = db.prepare("SELECT * FROM media WHERE id = ?").get() as any;
    if (media) {
      const filePath = path.join(UPLOADS_DIR, media.filename);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
      db.prepare("DELETE FROM media WHERE id = ?").run(id);
      res.json({ success: true });
    } else {
      res.status(404).json({ error: "Media not found" });
    }
  });

  // --- API Routes ---

  // Auth
  app.post("/api/login", (req, res) => {
    const { username, password } = req.body;
    if (username === "hadi111" && password === "hadi@hadi") {
      const token = jwt.sign({ user: "admin" }, JWT_SECRET, { expiresIn: "24h" });
      res.cookie("admin_token", token, { httpOnly: true, secure: true, sameSite: 'none' });
      return res.json({ success: true });
    }
    res.status(401).json({ error: "Invalid credentials" });
  });

  app.post("/api/logout", (req, res) => {
    res.clearCookie("admin_token");
    res.json({ success: true });
  });

  app.get("/api/check-auth", (req, res) => {
    const token = req.cookies.admin_token;
    if (!token) return res.json({ authenticated: false });
    try {
      jwt.verify(token, JWT_SECRET);
      res.json({ authenticated: true });
    } catch (err) {
      res.json({ authenticated: false });
    }
  });

  // Founder
  app.get("/api/founder", (req, res) => {
    const data = db.prepare("SELECT * FROM founder WHERE id = 1").get();
    res.json(data);
  });

  app.put("/api/founder", authenticate, (req, res) => {
    const { name, titles, profession, education, about, profile_image } = req.body;
    db.prepare(`
      UPDATE founder 
      SET name = ?, titles = ?, profession = ?, education = ?, about = ?, profile_image = ?
      WHERE id = 1
    `).run(name, titles, profession, education, about, profile_image);
    res.json({ success: true });
  });

  // Categories
  app.get("/api/categories", (req, res) => {
    const data = db.prepare("SELECT * FROM categories ORDER BY display_order ASC").all();
    res.json(data);
  });

  app.post("/api/categories", authenticate, (req, res) => {
    const { title, description, cover_image, content } = req.body;
    const result = db.prepare("INSERT INTO categories (title, description, cover_image, content) VALUES (?, ?, ?, ?)").run(title, description, cover_image, content);
    res.json({ id: result.lastInsertRowid });
  });

  app.put("/api/categories/:id", authenticate, (req, res) => {
    const { title, description, cover_image, content } = req.body;
    db.prepare("UPDATE categories SET title = ?, description = ?, cover_image = ?, content = ? WHERE id = ?").run(title, description, cover_image, content, req.params.id);
    res.json({ success: true });
  });

  app.delete("/api/categories/:id", authenticate, (req, res) => {
    db.prepare("DELETE FROM categories WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  // Blogs
  app.get("/api/blogs", (req, res) => {
    const { category_id, is_founder_blog } = req.query;
    let query = "SELECT * FROM blogs";
    const params = [];
    if (category_id) {
      query += " WHERE category_id = ?";
      params.push(category_id);
    } else if (is_founder_blog) {
      query += " WHERE is_founder_blog = 1";
    }
    query += " ORDER BY created_at DESC";
    const data = db.prepare(query).all(...params);
    res.json(data);
  });

  app.post("/api/blogs", authenticate, (req, res) => {
    const { title, content, image, category_id, is_founder_blog } = req.body;
    const result = db.prepare("INSERT INTO blogs (title, content, image, category_id, is_founder_blog) VALUES (?, ?, ?, ?, ?)").run(title, content, image, category_id || null, is_founder_blog ? 1 : 0);
    res.json({ id: result.lastInsertRowid });
  });

  app.put("/api/blogs/:id", authenticate, (req, res) => {
    const { title, content, image, category_id, is_founder_blog } = req.body;
    db.prepare("UPDATE blogs SET title = ?, content = ?, image = ?, category_id = ?, is_founder_blog = ? WHERE id = ?").run(title, content, image, category_id || null, is_founder_blog ? 1 : 0, req.params.id);
    res.json({ success: true });
  });

  app.delete("/api/blogs/:id", authenticate, (req, res) => {
    db.prepare("DELETE FROM blogs WHERE id = ?").run(req.params.id);
    res.json({ success: true });
  });

  // Social Links
  app.get("/api/socials", (req, res) => {
    const data = db.prepare("SELECT * FROM social_links").all();
    res.json(data);
  });

  app.put("/api/socials/:id", authenticate, (req, res) => {
    const { value } = req.body;
    db.prepare("UPDATE social_links SET value = ? WHERE id = ?").run(value, req.params.id);
    res.json({ success: true });
  });

  // Contact Messages
  app.post("/api/contact", (req, res) => {
    const { name, profession, category, message } = req.body;
    db.prepare("INSERT INTO messages (name, profession, category, message) VALUES (?, ?, ?, ?)").run(name, profession, category, message);
    
    // In a real scenario, we would use nodemailer here.
    // Since we don't have SMTP credentials, we log it.
    console.log(`New message from ${name} (${profession}): ${message}`);
    console.log(`Target Email: abdullahalhadi325@gmail.com`);
    
    res.json({ success: true });
  });

  app.get("/api/messages", authenticate, (req, res) => {
    const data = db.prepare("SELECT * FROM messages ORDER BY created_at DESC").all();
    res.json(data);
  });

  // Project Download
  app.get("/api/admin/download-project", authenticate, (req, res) => {
    const archive = archiver('zip', {
      zlib: { level: 9 }
    });

    res.attachment('hadi-portfolio-project.zip');

    archive.on('error', function(err) {
      res.status(500).send({error: err.message});
    });

    archive.pipe(res);

    archive.glob('**/*', {
      cwd: process.cwd(),
      ignore: [
        'node_modules/**', 
        'dist/**', 
        '.next/**', 
        'database.sqlite', 
        'database.sqlite-journal',
        'uploads/**',
        '.git/**'
      ]
    });

    archive.finalize();
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.resolve(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
