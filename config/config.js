module.exports = {
  appName: 'Smart Cloud',
  // Keep secrets in environment variables; do not commit .env files.
  port: Number(process.env.PORT || 3000)
};
