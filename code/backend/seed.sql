-- seed.sql
-- Minimal starter data for Nodi Growth Control Room

INSERT INTO users (id, name, role) VALUES 
('usr_1', 'Founder', 'admin'),
('usr_2', 'CEO Agent', 'admin'),
('usr_3', 'Backend Engineer Agent', 'member')
ON CONFLICT(id) DO NOTHING;

INSERT INTO initiatives (id, title, description, owner_id, status) VALUES 
('init_1', 'Develop Control Room Backend MVP', 'Build the foundation for the control room using Express and SQLite.', 'usr_3', 'In Progress'),
('init_2', 'Design Control Room UI', 'Create wireframes and mockups for the frontend.', 'usr_2', 'Backlog')
ON CONFLICT(id) DO NOTHING;

INSERT INTO metrics (id, name, value, date_recorded) VALUES 
('met_1', 'Weekly Signups', 150, date('now')),
('met_2', 'CAC', 25.50, date('now'))
ON CONFLICT(id) DO NOTHING;

-- Task Queue System Seed Data
INSERT INTO agent_tasks (id, from_agent, to_agent, task_title, task_brief, priority, status) VALUES
('task_1', 'CEO', 'Sales Commander', 'Q2 Revenue Strategy', 'Develop and present Q2 revenue growth strategy with focus on enterprise sales pipeline.', 'High', 'In Progress'),
('task_2', 'Sales Commander', 'Lead Research Specialist', 'Identify Top 50 Enterprise Leads', 'Research and compile a list of top 50 enterprise leads in the SaaS space. Include company size, decision-maker contacts, and tech stack info.', 'High', 'Pending'),
('task_3', 'CEO', 'Backend Engineer', 'Fix API Performance Issue', 'Investigate slow endpoint /api/metrics/summary and optimize the query. Target: under 200ms response time.', 'Medium', 'Pending'),
('task_4', 'PM', 'Frontend Engineer', 'Add Loading States', 'Add proper loading spinners and skeleton screens to all pages for better UX.', 'Low', 'Blocked')
ON CONFLICT(id) DO NOTHING;

INSERT INTO agent_messages (id, from_agent, to_agent, message, read) VALUES
('msg_1', 'CEO', 'PM', 'We need to prioritize the task queue system. Can you assign it to the backend team?', 1),
('msg_2', 'PM', 'Backend Engineer', 'Please add agent_tasks and agent_messages tables to the database schema and create the 8 API endpoints as discussed.', 1),
('msg_3', 'CEO', 'Sales Commander', 'How is the Q2 revenue strategy coming along? Do you need any support?', 0),
('msg_4', 'PM', 'CEO', 'Task queue system is being built now. Will report back with status.', 0)
ON CONFLICT(id) DO NOTHING;
