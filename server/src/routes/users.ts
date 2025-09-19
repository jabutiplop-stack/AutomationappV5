import express from 'express';
import bcrypt from 'bcryptjs';
import pool from '../config/database';
import { authenticateToken, requireAdmin, AuthRequest } from '../middleware/auth';
import { validateUserCreation, validateUserUpdate } from '../middleware/validation';

const router = express.Router();

// Get all users (admin only)
router.get('/', authenticateToken, requireAdmin, async (req: AuthRequest, res) => {
  try {
    const result = await pool.query(`
      SELECT u.id, u.email, u.is_active, u.created_at,
             p.first_name, p.last_name, p.role, 
             p.social_automation_access, p.mail_agent_access,
             p.created_at as profile_created_at, p.updated_at
      FROM users u
      LEFT JOIN user_profiles p ON u.id = p.user_id
      ORDER BY u.created_at DESC
    `);

    const users = result.rows.map(row => ({
      id: row.id,
      email: row.email,
      is_active: row.is_active,
      created_at: row.created_at,
      profile: {
        first_name: row.first_name,
        last_name: row.last_name,
        role: row.role,
        social_automation_access: row.social_automation_access,
        mail_agent_access: row.mail_agent_access,
        created_at: row.profile_created_at,
        updated_at: row.updated_at
      }
    }));

    res.json({ users });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create new user (admin only)
router.post('/', authenticateToken, requireAdmin, validateUserCreation, async (req: AuthRequest, res) => {
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');

    const { email, password, first_name, last_name, role, social_automation_access, mail_agent_access } = req.body;

    // Check if user already exists
    const existingUser = await client.query('SELECT id FROM users WHERE email = $1', [email]);
    if (existingUser.rows.length > 0) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'User with this email already exists' });
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 12);

    // Create user
    const userResult = await client.query(
      'INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id',
      [email, passwordHash]
    );

    const userId = userResult.rows[0].id;

    // Create user profile
    await client.query(
      'INSERT INTO user_profiles (user_id, first_name, last_name, role, social_automation_access, mail_agent_access) VALUES ($1, $2, $3, $4, $5, $6)',
      [userId, first_name, last_name, role, social_automation_access, mail_agent_access]
    );

    await client.query('COMMIT');

    res.status(201).json({ 
      message: 'User created successfully',
      user: {
        id: userId,
        email,
        profile: {
          first_name,
          last_name,
          role,
          social_automation_access,
          mail_agent_access
        }
      }
    });

  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Create user error:', error);
    res.status(500).json({ error: 'Internal server error' });
  } finally {
    client.release();
  }
});

// Update user (admin only)
router.put('/:id', authenticateToken, requireAdmin, validateUserUpdate, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    const { first_name, last_name, role, social_automation_access, mail_agent_access } = req.body;

    // Check if user exists
    const userExists = await pool.query('SELECT id FROM users WHERE id = $1', [id]);
    if (userExists.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Update user profile
    const updateFields = [];
    const updateValues = [];
    let paramCount = 1;

    if (first_name !== undefined) {
      updateFields.push(`first_name = $${paramCount++}`);
      updateValues.push(first_name);
    }
    if (last_name !== undefined) {
      updateFields.push(`last_name = $${paramCount++}`);
      updateValues.push(last_name);
    }
    if (role !== undefined) {
      updateFields.push(`role = $${paramCount++}`);
      updateValues.push(role);
    }
    if (social_automation_access !== undefined) {
      updateFields.push(`social_automation_access = $${paramCount++}`);
      updateValues.push(social_automation_access);
    }
    if (mail_agent_access !== undefined) {
      updateFields.push(`mail_agent_access = $${paramCount++}`);
      updateValues.push(mail_agent_access);
    }

    if (updateFields.length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    updateValues.push(id);
    const query = `UPDATE user_profiles SET ${updateFields.join(', ')} WHERE user_id = $${paramCount} RETURNING *`;

    const result = await pool.query(query, updateValues);

    res.json({ 
      message: 'User updated successfully',
      profile: result.rows[0]
    });

  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete user (admin only)
router.delete('/:id', authenticateToken, requireAdmin, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;

    // Check if user exists
    const userExists = await pool.query('SELECT id FROM users WHERE id = $1', [id]);
    if (userExists.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Prevent admin from deleting themselves
    if (id === req.user!.id) {
      return res.status(400).json({ error: 'Cannot delete your own account' });
    }

    // Delete user (cascade will delete profile)
    await pool.query('DELETE FROM users WHERE id = $1', [id]);

    res.json({ message: 'User deleted successfully' });

  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;