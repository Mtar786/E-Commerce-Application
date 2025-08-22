import mongoose from 'mongoose';

/*
 * Establishes a cached connection to MongoDB using Mongoose.  Without
 * caching, Next.js API routes and `getServerSideProps` could create a
 * new connection on every invocation which quickly exhausts the
 * connection pool.  When the `MONGODB_URI` environment variable is not
 * defined the function will throw to alert the developer at build
 * time.
 */

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error(
    'Please define the MONGODB_URI environment variable inside .env.local'
  );
}

let cached = global.mongoose;
if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function dbConnect() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
      return mongoose;
    });
  }
  cached.conn = await cached.promise;
  return cached.conn;
}

export default dbConnect;
