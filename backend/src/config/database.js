import pgPromise from 'pg-promise';
import 'dotenv/config';

const pgp = pgPromise();

const connection = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'nexus_db',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
};

export const db = pgp(connection);

// Create tables if they don't exist
export async function initializeDatabase() {
  try {
    await db.none(`
      CREATE TABLE IF NOT EXISTS users (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        first_name VARCHAR(100),
        last_name VARCHAR(100),
        phone VARCHAR(20),
        role VARCHAR(50) NOT NULL,
        status VARCHAR(50) DEFAULT 'active',
        profile_image_url TEXT,
        bio TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        last_login TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS volunteers (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
        verified_skills TEXT[],
        certifications TEXT[],
        expertise_areas TEXT[],
        languages VARCHAR(100)[],
        volunteering_interests TEXT[],
        preferred_sectors TEXT[],
        weekly_availability_hours INT,
        emergency_availability BOOLEAN DEFAULT FALSE,
        location_latitude DECIMAL(9, 6),
        location_longitude DECIMAL(9, 6),
        service_radius_km INT,
        transportation_access TEXT[],
        physical_assets TEXT[],
        reliability_score DECIMAL(3, 2) DEFAULT 5,
        trust_score DECIMAL(3, 2) DEFAULT 5,
        total_hours_volunteered INT DEFAULT 0,
        tasks_completed INT DEFAULT 0,
        impact_points INT DEFAULT 0,
        badges TEXT[],
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS ngos (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
        organization_name VARCHAR(255) NOT NULL,
        registration_number VARCHAR(100),
        sector VARCHAR(100),
        operational_areas TEXT[],
        total_volunteers INT DEFAULT 0,
        total_beneficiaries INT DEFAULT 0,
        monthly_events INT DEFAULT 0,
        contact_phone VARCHAR(20),
        website VARCHAR(255),
        certification_status VARCHAR(50),
        collaboration_score DECIMAL(3, 2) DEFAULT 5,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS tasks (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        ngo_id UUID NOT NULL REFERENCES ngos(id),
        title VARCHAR(255) NOT NULL,
        description TEXT,
        category VARCHAR(100),
        required_skills TEXT[],
        required_volunteers INT,
        status VARCHAR(50) DEFAULT 'open',
        priority VARCHAR(50) DEFAULT 'medium',
        deadline TIMESTAMP,
        location_latitude DECIMAL(9, 6),
        location_longitude DECIMAL(9, 6),
        location_address TEXT,
        impact_metric VARCHAR(100),
        beneficiary_count INT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS volunteer_matches (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        volunteer_id UUID NOT NULL REFERENCES volunteers(id),
        task_id UUID NOT NULL REFERENCES tasks(id),
        match_score DECIMAL(3, 2),
        status VARCHAR(50) DEFAULT 'suggested',
        accepted_at TIMESTAMP,
        completed_at TIMESTAMP,
        feedback_rating INT,
        feedback_text TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS heatmap_data (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        region_name VARCHAR(255),
        latitude DECIMAL(9, 6),
        longitude DECIMAL(9, 6),
        category VARCHAR(100),
        severity_score DECIMAL(3, 2),
        case_count INT,
        data_source VARCHAR(100),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS disasters (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        type VARCHAR(100),
        location_latitude DECIMAL(9, 6),
        location_longitude DECIMAL(9, 6),
        location_address TEXT,
        severity VARCHAR(50),
        status VARCHAR(50) DEFAULT 'active',
        volunteers_needed INT,
        volunteers_assigned INT,
        description TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS food_donations (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        donor_id UUID NOT NULL REFERENCES users(id),
        food_type VARCHAR(100),
        quantity INT,
        unit VARCHAR(20),
        expiration_date DATE,
        location_latitude DECIMAL(9, 6),
        location_longitude DECIMAL(9, 6),
        pickup_address TEXT,
        status VARCHAR(50) DEFAULT 'available',
        assigned_volunteer_id UUID REFERENCES volunteers(id),
        delivery_status VARCHAR(50),
        delivered_at TIMESTAMP,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS events (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        ngo_id UUID NOT NULL REFERENCES ngos(id),
        title VARCHAR(255) NOT NULL,
        description TEXT,
        event_type VARCHAR(100),
        start_date TIMESTAMP NOT NULL,
        end_date TIMESTAMP,
        location_address TEXT,
        location_latitude DECIMAL(9, 6),
        location_longitude DECIMAL(9, 6),
        required_volunteers INT,
        registered_volunteers INT DEFAULT 0,
        status VARCHAR(50) DEFAULT 'planned',
        sponsor_id UUID REFERENCES users(id),
        budget DECIMAL(12, 2),
        impact_expected INT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS audit_logs (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID REFERENCES users(id),
        action VARCHAR(255),
        entity_type VARCHAR(100),
        entity_id UUID,
        changes JSONB,
        ip_address VARCHAR(45),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      CREATE INDEX IF NOT EXISTS idx_volunteers_user_id ON volunteers(user_id);
      CREATE INDEX IF NOT EXISTS idx_ngos_user_id ON ngos(user_id);
      CREATE INDEX IF NOT EXISTS idx_tasks_ngo_id ON tasks(ngo_id);
      CREATE INDEX IF NOT EXISTS idx_matches_volunteer_id ON volunteer_matches(volunteer_id);
      CREATE INDEX IF NOT EXISTS idx_matches_task_id ON volunteer_matches(task_id);
      CREATE INDEX IF NOT EXISTS idx_heatmap_location ON heatmap_data(latitude, longitude);
      CREATE INDEX IF NOT EXISTS idx_disasters_location ON disasters(location_latitude, location_longitude);
      CREATE INDEX IF NOT EXISTS idx_food_donations_status ON food_donations(status);
      CREATE INDEX IF NOT EXISTS idx_events_ngo_id ON events(ngo_id);
      CREATE INDEX IF NOT EXISTS idx_audit_logs_user_id ON audit_logs(user_id);
      CREATE INDEX IF NOT EXISTS idx_audit_logs_created_at ON audit_logs(created_at);
    `);
    console.log('✓ Database tables initialized');
  } catch (error) {
    console.error('Database initialization error:', error);
    throw error;
  }
}
