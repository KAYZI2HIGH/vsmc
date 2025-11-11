-- Create deployments table for VSMC
-- This table stores all smart contract deployments

CREATE TABLE IF NOT EXISTS public.deployments (
    id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id uuid NOT NULL REFERENCES next_auth.users(id) ON DELETE CASCADE,
    github_repo_id integer NOT NULL,
    github_repo_name text NOT NULL,
    github_repo_full_name text NOT NULL,
    github_repo_url text NOT NULL,
    github_branch text DEFAULT 'main',
    github_commit_sha text,
    contract_name text NOT NULL,
    contract_path text NOT NULL,
    constructor_args jsonb DEFAULT '[]'::jsonb,
    status text DEFAULT 'pending' CHECK (status IN ('pending', 'validating', 'building', 'ready', 'deploying', 'deployed', 'failed', 'cancelled')),
    network text DEFAULT 'alfajores' CHECK (network IN ('alfajores', 'mainnet')),
    contract_address text,
    transaction_hash text,
    celoscan_url text,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    deployed_at timestamp with time zone
);

-- Enable RLS
ALTER TABLE public.deployments ENABLE ROW LEVEL SECURITY;

-- RLS Policy: Users can only see their own deployments
CREATE POLICY "Users can view their own deployments"
    ON public.deployments
    FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own deployments"
    ON public.deployments
    FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own deployments"
    ON public.deployments
    FOR UPDATE
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

-- Grant permissions
GRANT ALL ON TABLE public.deployments TO authenticated;
GRANT SELECT ON TABLE public.deployments TO service_role;

-- Create index for faster user queries
CREATE INDEX idx_deployments_user_id ON public.deployments(user_id);
CREATE INDEX idx_deployments_status ON public.deployments(status);
CREATE INDEX idx_deployments_created_at ON public.deployments(created_at DESC);
