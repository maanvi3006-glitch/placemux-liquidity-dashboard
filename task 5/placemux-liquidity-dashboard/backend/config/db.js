export const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 27017,
  name: process.env.DB_NAME || 'placemux_dashboard',
  uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/placemux_dashboard'
};

export function connectDatabase() {
  // This would initialize MongoDB connection
  // Example with MongoDB:
  // mongoose.connect(dbConfig.uri)
  console.log('Connecting to database:', dbConfig.name);
}

export default dbConfig;
