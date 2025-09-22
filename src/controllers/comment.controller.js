import * as commentService from '../services/comment.service.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getAllComments = asyncHandler(async (req, res) => {
  const comments = await commentService.getAllComments();
  res.status(200).json(new ApiResponse(200, comments, 'All comments retrieved'));
});

export const getCommentsByPostId = asyncHandler(async (req, res) => {
  const postId = parseInt(req.params.postId, 10);
  const comments = await commentService.getCommentsByPostId(postId);
  res.status(200).json(new ApiResponse(200, comments, 'Comments for post retrieved'));
});

export const createCommentForPost = asyncHandler(async (req, res) => {
  const postId = parseInt(req.params.postId, 10);
  const { text, authorId } = req.body;

  const newComment = await commentService.createComment({ text, postId, authorId });
  res.status(201).json(new ApiResponse(201, newComment, 'Comment created successfully'));
});

export const createComment = asyncHandler(async (req, res) => {
  const { postId, authorId, text } = req.body;

  const newComment = await commentService.createComment({ text, postId, authorId });
  res.status(201).json(new ApiResponse(201, newComment, 'Comment created successfully'));
});
