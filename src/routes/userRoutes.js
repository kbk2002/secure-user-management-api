const express = require('express');
const bcrypt = require('bcryptjs');
const { run, get, all } = require('../db/database');
const { authenticate, requireAdmin } = require('../middleware/auth');

const router = express.Router();

function publicUser(user) {
  return {
    id: user.id,
    username: user.username,
    email: user.email,
    role: user.role,
    created_at: user.created_at,
    updated_at: user.updated_at
  };
}

router.use(authenticate);

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: List all users
 *     tags: [Users]
 */
router.get('/', requireAdmin, async (req, res) => {
  const users = await all('SELECT * FROM users ORDER BY id DESC');
  return res.json(users.map(publicUser));
});

/**
 * @swagger
 * /api/users/{id}:
 *   get:
 *     summary: Get user by ID
 *     tags: [Users]
 */
router.get('/:id', async (req, res) => {
  const targetId = Number(req.params.id);
  if (req.user.role !== 'admin' && req.user.id !== targetId) {
    return res.status(403).json({ message: 'Access denied' });
  }

  const user = await get('SELECT * FROM users WHERE id = ?', [targetId]);
  if (!user) return res.status(404).json({ message: 'User not found' });
  return res.json(publicUser(user));
});

/**
 * @swagger
 * /api/users/{id}:
 *   put:
 *     summary: Update user by ID
 *     tags: [Users]
 */
router.put('/:id', async (req, res) => {
  const targetId = Number(req.params.id);
  if (req.user.role !== 'admin' && req.user.id !== targetId) {
    return res.status(403).json({ message: 'Access denied' });
  }

  const current = await get('SELECT * FROM users WHERE id = ?', [targetId]);
  if (!current) return res.status(404).json({ message: 'User not found' });

  const username = req.body.username || current.username;
  const email = req.body.email || current.email;
  const role = req.user.role === 'admin' && req.body.role ? req.body.role : current.role;
  const passwordHash = req.body.password ? await bcrypt.hash(req.body.password, 12) : current.password_hash;

  await run(
    'UPDATE users SET username = ?, email = ?, password_hash = ?, role = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
    [username, email, passwordHash, role, targetId]
  );

  const updated = await get('SELECT * FROM users WHERE id = ?', [targetId]);
  return res.json(publicUser(updated));
});

/**
 * @swagger
 * /api/users/{id}:
 *   delete:
 *     summary: Delete user by ID
 *     tags: [Users]
 */
router.delete('/:id', requireAdmin, async (req, res) => {
  const result = await run('DELETE FROM users WHERE id = ?', [req.params.id]);
  if (result.changes === 0) return res.status(404).json({ message: 'User not found' });
  return res.status(204).send();
});

module.exports = router;
