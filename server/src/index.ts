import 'dotenv/config';
import { InteractUpDatabase } from './db/database.js';
import { createApp } from './app.js';

const PORT = Number(process.env.PORT || 4000);
const db = new InteractUpDatabase();
const app = createApp(db);

app.listen(PORT, () => {
  console.log(`InteractUp 3D Campus API listening on http://localhost:${PORT}`);
});
