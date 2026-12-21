-- SKB Portfolio Database Schema
-- Supabase PostgreSQL

-- Skills table
CREATE TABLE skills (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    icon TEXT,
    category TEXT NOT NULL,
    level INTEGER NOT NULL CHECK (level >= 0 AND level <= 100),
    description TEXT,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Projects table
CREATE TABLE projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    short_description TEXT,
    description TEXT,
    tech_stack TEXT[] DEFAULT '{}',
    domain TEXT,
    image_url TEXT,
    image_path TEXT,
    github_url TEXT,
    project_url TEXT,
    featured BOOLEAN DEFAULT FALSE,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Services table
CREATE TABLE services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT,
    icon TEXT,
    tech_stack TEXT[] DEFAULT '{}',
    domain TEXT,
    availability BOOLEAN DEFAULT TRUE,
    price TEXT,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Messages table
CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    service TEXT,
    project_idea TEXT,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'New' CHECK (status IN ('New', 'Read', 'Contacted', 'Closed')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Admin settings table
CREATE TABLE admin_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT,
    title TEXT,
    bio TEXT,
    email TEXT,
    phone TEXT,
    location TEXT,
    github_url TEXT,
    linkedin_url TEXT,
    instagram_url TEXT,
    twitter_url TEXT,
    availability_status TEXT DEFAULT 'Available for freelance work',
    smtp_host TEXT,
    smtp_port INTEGER,
    smtp_user TEXT,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_skills_category ON skills(category);
CREATE INDEX idx_skills_display_order ON skills(display_order);
CREATE INDEX idx_projects_domain ON projects(domain);
CREATE INDEX idx_projects_featured ON projects(featured);
CREATE INDEX idx_projects_display_order ON projects(display_order);
CREATE INDEX idx_services_domain ON services(domain);
CREATE INDEX idx_services_display_order ON services(display_order);
CREATE INDEX idx_messages_status ON messages(status);
CREATE INDEX idx_messages_created_at ON messages(created_at DESC);

-- Enable Row Level Security
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_settings ENABLE ROW LEVEL SECURITY;

-- Public read policies
CREATE POLICY "Public can view skills" ON skills FOR SELECT USING (true);
CREATE POLICY "Public can view projects" ON projects FOR SELECT USING (true);
CREATE POLICY "Public can view services" ON services FOR SELECT USING (true);
CREATE POLICY "Public can view admin_settings" ON admin_settings FOR SELECT USING (true);

-- Messages: anyone can insert
CREATE POLICY "Anyone can submit messages" ON messages FOR INSERT WITH CHECK (true);

-- Admin policies (service role bypasses RLS automatically)
CREATE POLICY "Admin full access to skills" ON skills FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Admin full access to projects" ON projects FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Admin full access to services" ON services FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Admin full access to messages" ON messages FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Admin full access to admin_settings" ON admin_settings FOR ALL USING (auth.role() = 'service_role');

-- Seed data
INSERT INTO admin_settings (name, title, bio, email, phone, location, github_url, linkedin_url, instagram_url, availability_status) VALUES (
    'Sarathkumar Balaji',
    'Embedded Systems & IoT Engineer',
    'Engineering intelligent hardware. Connecting the future.',
    'sarath@example.com',
    '+91 98765 43210',
    'India',
    'https://github.com/skb',
    'https://linkedin.com/in/skb',
    'https://instagram.com/skb',
    'Available for freelance work'
);