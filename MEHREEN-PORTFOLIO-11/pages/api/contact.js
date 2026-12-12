import fs from 'fs';
import path from 'path';

export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: 'All fields are required.' });
  }

  const filePath = path.join(process.cwd(), 'data', 'messages.json');
  let existingMessages = [];

  if (fs.existsSync(filePath)) {
    const fileData = fs.readFileSync(filePath, 'utf-8');
    existingMessages = JSON.parse(fileData || '[]');
  }

  const newEntry = {
    id: Date.now(),
    name,
    email,
    message,
    submittedAt: new Date().toISOString(),
  };

  existingMessages.push(newEntry);
  fs.writeFileSync(filePath, JSON.stringify(existingMessages, null, 2));

  return res.status(200).json({ message: 'Message saved successfully!' });
}
