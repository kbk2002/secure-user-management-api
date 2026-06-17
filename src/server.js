const app = require('./app');
const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Secure User Management API running on port ${port}`);
  console.log(`Swagger docs available at http://localhost:${port}/api/docs`);
});
