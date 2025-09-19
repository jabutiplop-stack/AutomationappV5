import fs from 'fs';
import path from 'path';
import pool from '../config/database';

async function runMigrations() {
  try {
    console.log('Running database migrations...');
    
    const schemaPath = path.join(__dirname, 'schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');
    
    await pool.query(schema);
    
    console.log('Database migrations completed successfully!');
    
    // Create demo users
    await createDemoUsers();
    
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

async function createDemoUsers() {
  const bcrypt = require('bcryptjs');
  
  try {
    // Check if demo users already exist
    const existingAdmin = await pool.query('SELECT id FROM users WHERE email = $1', ['admin@demo.com']);
    const existingUser = await pool.query('SELECT id FROM users WHERE email = $1', ['user@demo.com']);
    
    if (existingAdmin.rows.length === 0) {
      // Create admin user
      const adminPasswordHash = await bcrypt.hash('admin123', 12);
      const adminResult = await pool.query(
        'INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id',
        ['admin@demo.com', adminPasswordHash]
      );
      
      // Create admin profile
      await pool.query(
        'INSERT INTO user_profiles (user_id, first_name, last_name, role, social_automation_access, mail_agent_access) VALUES ($1, $2, $3, $4, $5, $6)',
        [adminResult.rows[0].id, 'Admin', 'User', 'admin', true, true]
      );
      
      console.log('Demo admin user created: admin@demo.com / admin123');
    }
    
    if (existingUser.rows.length === 0) {
      // Create regular user
      const userPasswordHash = await bcrypt.hash('user123', 12);
      const userResult = await pool.query(
        'INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id',
        ['user@demo.com', userPasswordHash]
      );
      
      // Create user profile
      await pool.query(
        'INSERT INTO user_profiles (user_id, first_name, last_name, role, social_automation_access, mail_agent_access) VALUES ($1, $2, $3, $4, $5, $6)',
        [userResult.rows[0].id, 'Demo', 'User', 'user', false, false]
      );
      
      console.log('Demo regular user created: user@demo.com / user123');
    }
    
  } catch (error) {
    console.error('Error creating demo users:', error);
  }
}

if (require.main === module) {
  runMigrations();
}

export { runMigrations };