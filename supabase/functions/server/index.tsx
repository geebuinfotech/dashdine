import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js@2";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-38938539/health", (c) => {
  return c.json({ status: "ok" });
});

// Signup endpoint - Create admin and POS users
app.post("/make-server-38938539/setup-users", async (c) => {
  try {
    // Set these as Supabase function secrets; never write them in the code.
    const adminPassword = Deno.env.get('SETUP_ADMIN_PASSWORD');
    const posPassword = Deno.env.get('SETUP_POS_PASSWORD');
    if (!adminPassword || !posPassword) {
      return c.json({ error: 'SETUP_ADMIN_PASSWORD and SETUP_POS_PASSWORD must be set' }, 500);
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
    );

    // Create admin user
    const { data: adminData, error: adminError } = await supabase.auth.admin.createUser({
      email: 'admin@dashdine.app',
      password: adminPassword,
      user_metadata: { 
        name: 'Admin User',
        role: 'admin'
      },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });

    if (adminError && adminError.message !== 'User already registered') {
      console.log('⚠️ Admin user creation error:', adminError);
      return c.json({ error: 'Failed to create admin user', details: adminError.message }, 500);
    }

    // Create POS user
    const { data: posData, error: posError } = await supabase.auth.admin.createUser({
      email: 'pos@dashdine.app',
      password: posPassword,
      user_metadata: { 
        name: 'POS Staff',
        role: 'staff',
        pin: '1234'
      },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });

    if (posError && posError.message !== 'User already registered') {
      console.log('⚠️ POS user creation error:', posError);
      return c.json({ error: 'Failed to create POS user', details: posError.message }, 500);
    }

    return c.json({ 
      success: true, 
      message: 'Users created successfully',
      users: {
        admin: adminData?.user?.email || 'already exists',
        pos: posData?.user?.email || 'already exists'
      }
    });

  } catch (error) {
    console.log('⚠️ Setup users error:', error);
    return c.json({ error: 'Setup failed', details: error.message }, 500);
  }
});

Deno.serve(app.fetch);