import pool from '../config/db.js';
import { ApiError } from '../utils/ApiError.js';

// Get all comments
export const getAllComments = async () => {
  const [rows] = await pool.query('SELECT * FROM comments');
  return rows;
};

// Get comments by postId
export const getCommentsByPostId = async (postId) => {
  const [rows] = await pool.query('SELECT * FROM comments WHERE postId = ?', [postId]);
  return rows;
};

// Create a new comment
export const createComment = async ({ text, postId, authorId }) => {
  try {
    const [result] = await pool.query(
      'INSERT INTO comments (text, postId, authorId) VALUES (?, ?, ?)',
      [text, postId, authorId]
    );

    const newCommentId = result.insertId;
    const [rows] = await pool.query('SELECT * FROM comments WHERE id = ?', [newCommentId]);
    return rows[0];
  } catch (error) {
    if (error.code === 'ER_NO_REFERENCED_ROW_2') {
      throw new ApiError(400, 'Invalid postId or authorId. The specified post or user does not exist.');
    }
    throw error;
  }
};