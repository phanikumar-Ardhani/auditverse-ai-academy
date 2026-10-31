CREATE TYPE public.app_role AS ENUM ('admin','content_editor','learner');
CREATE TYPE public.organisation_role AS ENUM ('owner','admin','auditor','reviewer','viewer');
CREATE TABLE public.profiles (id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE, display_name text NOT NULL DEFAULT '', avatar_url text, preferences jsonb NOT NULL DEFAULT '{}', created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT, UPDATE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.user_roles (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE, role public.app_role NOT NULL DEFAULT 'learner', UNIQUE(user_id,role));
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.organisations (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), name text NOT NULL, created_by uuid NOT NULL, content_label text NOT NULL DEFAULT 'DEMO' CHECK(content_label IN ('DEMO','CUSTOMER')), created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT ON public.organisations TO authenticated;
GRANT ALL ON public.organisations TO service_role;
ALTER TABLE public.organisations ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.organisation_members (organisation_id uuid NOT NULL REFERENCES public.organisations(id), user_id uuid NOT NULL, role public.organisation_role NOT NULL DEFAULT 'viewer', created_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY(organisation_id,user_id));
GRANT SELECT ON public.organisation_members TO authenticated;
GRANT ALL ON public.organisation_members TO service_role;
ALTER TABLE public.organisation_members ENABLE ROW LEVEL SECURITY;
CREATE INDEX organisation_members_user_idx ON public.organisation_members(user_id,organisation_id);
CREATE FUNCTION public.has_role(_user_id uuid,_role public.app_role) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path='' AS $$ SELECT _user_id=auth.uid() AND EXISTS(SELECT 1 FROM public.user_roles WHERE user_id=_user_id AND role=_role) $$;
CREATE FUNCTION public.is_content_editor() RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path='' AS $$ SELECT EXISTS(SELECT 1 FROM public.user_roles WHERE user_id=auth.uid() AND role IN ('admin','content_editor')) $$;
CREATE FUNCTION public.has_org_role(_organisation_id uuid,_roles public.organisation_role[]) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path='' AS $$ SELECT EXISTS(SELECT 1 FROM public.organisation_members WHERE organisation_id=_organisation_id AND user_id=auth.uid() AND role=ANY(_roles)) $$;
CREATE FUNCTION public.is_org_member(_organisation_id uuid) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path='' AS $$ SELECT EXISTS(SELECT 1 FROM public.organisation_members WHERE organisation_id=_organisation_id AND user_id=auth.uid()) $$;
REVOKE ALL ON FUNCTION public.has_role(uuid,public.app_role),public.is_content_editor(),public.has_org_role(uuid,public.organisation_role[]),public.is_org_member(uuid) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid,public.app_role),public.is_content_editor(),public.has_org_role(uuid,public.organisation_role[]),public.is_org_member(uuid) TO authenticated,service_role;
CREATE POLICY profiles_read ON public.profiles FOR SELECT TO authenticated USING(id=auth.uid());
CREATE POLICY profiles_update ON public.profiles FOR UPDATE TO authenticated USING(id=auth.uid()) WITH CHECK(id=auth.uid());
CREATE POLICY own_roles_read ON public.user_roles FOR SELECT TO authenticated USING(user_id=auth.uid());
CREATE POLICY organisations_read ON public.organisations FOR SELECT TO authenticated USING(public.is_org_member(id));
CREATE POLICY members_read ON public.organisation_members FOR SELECT TO authenticated USING(public.is_org_member(organisation_id));
CREATE FUNCTION public.handle_new_auditverse_user() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$ BEGIN INSERT INTO public.profiles(id) VALUES(NEW.id) ON CONFLICT DO NOTHING; INSERT INTO public.user_roles(user_id,role) VALUES(NEW.id,'learner') ON CONFLICT DO NOTHING; RETURN NEW; END $$;
REVOKE ALL ON FUNCTION public.handle_new_auditverse_user() FROM PUBLIC,anon,authenticated;
CREATE TRIGGER auditverse_user_created AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.handle_new_auditverse_user();
INSERT INTO public.profiles(id) SELECT id FROM auth.users ON CONFLICT DO NOTHING;
INSERT INTO public.user_roles(user_id,role) SELECT id,'learner'::public.app_role FROM auth.users ON CONFLICT DO NOTHING;
DO $schema$
DECLARE r record; common text := 'id uuid PRIMARY KEY DEFAULT gen_random_uuid(), created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now(), '; catalog text := 'slug text NOT NULL UNIQUE, title text NOT NULL, content_label text NOT NULL DEFAULT ''DEMO'' CHECK(content_label IN (''DEMO'',''REFERENCE'')), publication_status text NOT NULL DEFAULT ''draft'' CHECK(publication_status IN (''draft'',''published'',''archived'')), ';
BEGIN
FOR r IN SELECT * FROM (VALUES
('learning_courses',true,'description text NOT NULL DEFAULT '''', track text, difficulty text, source_references jsonb NOT NULL DEFAULT ''[]'''),
('course_modules',true,'course_id uuid NOT NULL REFERENCES public.learning_courses(id), position integer NOT NULL DEFAULT 0 CHECK(position>=0), UNIQUE(course_id,position)'),
('course_lessons',true,'module_id uuid NOT NULL REFERENCES public.course_modules(id), position integer NOT NULL DEFAULT 0 CHECK(position>=0), body text NOT NULL DEFAULT '''', duration_minutes integer CHECK(duration_minutes>=0), UNIQUE(module_id,position)'),
('frameworks',true,'publisher text NOT NULL, description text NOT NULL DEFAULT '''', source_url text'),
('framework_versions',false,'framework_id uuid NOT NULL REFERENCES public.frameworks(id), version text NOT NULL, jurisdiction text NOT NULL, effective_from date, effective_until date, source_url text NOT NULL, source_references jsonb NOT NULL DEFAULT ''[]'', verification_status text NOT NULL DEFAULT ''unverified'' CHECK(verification_status IN (''unverified'',''reviewed'')), reviewed_by uuid, reviewed_at timestamptz, content_label text NOT NULL DEFAULT ''DEMO'' CHECK(content_label IN (''DEMO'',''REFERENCE'')), publication_status text NOT NULL DEFAULT ''draft'' CHECK(publication_status IN (''draft'',''published'',''archived'')), UNIQUE(framework_id,version,jurisdiction), CHECK(effective_until IS NULL OR effective_from IS NULL OR effective_until>=effective_from), CHECK(verification_status<>''reviewed'' OR (reviewed_by IS NOT NULL AND reviewed_at IS NOT NULL))'),
('framework_requirements',false,'framework_version_id uuid NOT NULL REFERENCES public.framework_versions(id), reference_code text NOT NULL, title text NOT NULL, summary text NOT NULL DEFAULT '''', source_url text NOT NULL, source_locator text, content_label text NOT NULL DEFAULT ''DEMO'' CHECK(content_label IN (''DEMO'',''REFERENCE'')), publication_status text NOT NULL DEFAULT ''draft'' CHECK(publication_status IN (''draft'',''published'',''archived'')), UNIQUE(framework_version_id,reference_code)'),
('controls',true,'description text NOT NULL DEFAULT '''', control_domain text'),
('requirement_control_mappings',false,'requirement_id uuid NOT NULL REFERENCES public.framework_requirements(id), control_id uuid NOT NULL REFERENCES public.controls(id), rationale text NOT NULL DEFAULT '''', source_url text, content_label text NOT NULL DEFAULT ''DEMO'' CHECK(content_label IN (''DEMO'',''REFERENCE'')), publication_status text NOT NULL DEFAULT ''draft'' CHECK(publication_status IN (''draft'',''published'',''archived'')), UNIQUE(requirement_id,control_id)'),
('dictionary_terms',true,'definition text NOT NULL, acronym text, domain text, source_url text, source_references jsonb NOT NULL DEFAULT ''[]'''),
('dictionary_synonyms',false,'term_id uuid NOT NULL REFERENCES public.dictionary_terms(id), synonym text NOT NULL, UNIQUE(term_id,synonym)'),
('dictionary_related_terms',false,'term_id uuid NOT NULL REFERENCES public.dictionary_terms(id), related_term_id uuid NOT NULL REFERENCES public.dictionary_terms(id), relationship text NOT NULL DEFAULT ''related'', UNIQUE(term_id,related_term_id), CHECK(term_id<>related_term_id)'),
('certification_tracks',true,'awarding_body text NOT NULL, syllabus_version text NOT NULL, source_url text NOT NULL, jurisdiction text, effective_from date, effective_until date, disclaimer text NOT NULL DEFAULT ''Independent learning content; not affiliated with or endorsed by the awarding body.'', CHECK(effective_until IS NULL OR effective_from IS NULL OR effective_until>=effective_from)'),
('certification_topics',true,'track_id uuid NOT NULL REFERENCES public.certification_tracks(id), position integer NOT NULL DEFAULT 0 CHECK(position>=0), weight_percent numeric CHECK(weight_percent BETWEEN 0 AND 100), source_url text, UNIQUE(track_id,position)'),
('practice_questions',false,'topic_id uuid NOT NULL REFERENCES public.certification_topics(id), prompt text NOT NULL, options jsonb NOT NULL CHECK(jsonb_typeof(options)=''array''), question_type text NOT NULL DEFAULT ''single_choice'' CHECK(question_type IN (''single_choice'',''multiple_choice'')), content_label text NOT NULL DEFAULT ''DEMO'' CHECK(content_label IN (''DEMO'',''REFERENCE'')), publication_status text NOT NULL DEFAULT ''draft'' CHECK(publication_status IN (''draft'',''published'',''archived''))'),
('audit_simulations',true,'description text NOT NULL DEFAULT '''', difficulty text'),
('simulation_scenarios',true,'simulation_id uuid NOT NULL REFERENCES public.audit_simulations(id), narrative text NOT NULL DEFAULT '''', UNIQUE(id,simulation_id)'),
('simulation_stages',true,'scenario_id uuid NOT NULL REFERENCES public.simulation_scenarios(id), position integer NOT NULL DEFAULT 0 CHECK(position>=0), instructions text NOT NULL DEFAULT '''', UNIQUE(scenario_id,position), UNIQUE(id,scenario_id)')
) AS x(name,use_catalog,body)
LOOP
EXECUTE format('CREATE TABLE public.%I (%s%s%s)',r.name,common,CASE WHEN r.use_catalog THEN catalog ELSE '' END,r.body);
EXECUTE format('GRANT SELECT ON public.%I TO authenticated',r.name);
EXECUTE format('GRANT ALL ON public.%I TO service_role',r.name);
EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY',r.name);
END LOOP;
END $schema$;
CREATE TABLE public.practice_question_keys(question_id uuid PRIMARY KEY REFERENCES public.practice_questions(id), correct_answer jsonb NOT NULL, explanation text NOT NULL DEFAULT '');
GRANT SELECT ON public.practice_question_keys TO authenticated;
GRANT ALL ON public.practice_question_keys TO service_role;
ALTER TABLE public.practice_question_keys ENABLE ROW LEVEL SECURITY;
CREATE POLICY question_keys_editors ON public.practice_question_keys FOR SELECT TO authenticated USING(public.is_content_editor());
DO $policies$
DECLARE r record;
BEGIN
FOR r IN SELECT * FROM (VALUES
('learning_courses','publication_status=''published'''),
('course_modules','publication_status=''published'' AND EXISTS(SELECT 1 FROM public.learning_courses c WHERE c.id=course_id)'),
('course_lessons','publication_status=''published'' AND EXISTS(SELECT 1 FROM public.course_modules m WHERE m.id=module_id)'),
('frameworks','publication_status=''published'''),
('framework_versions','publication_status=''published'' AND EXISTS(SELECT 1 FROM public.frameworks f WHERE f.id=framework_id)'),
('framework_requirements','publication_status=''published'' AND EXISTS(SELECT 1 FROM public.framework_versions v WHERE v.id=framework_version_id)'),
('controls','publication_status=''published'''),
('requirement_control_mappings','publication_status=''published'' AND EXISTS(SELECT 1 FROM public.framework_requirements r WHERE r.id=requirement_id) AND EXISTS(SELECT 1 FROM public.controls c WHERE c.id=control_id)'),
('dictionary_terms','publication_status=''published'''),
('dictionary_synonyms','EXISTS(SELECT 1 FROM public.dictionary_terms t WHERE t.id=term_id)'),
('dictionary_related_terms','EXISTS(SELECT 1 FROM public.dictionary_terms t WHERE t.id=term_id) AND EXISTS(SELECT 1 FROM public.dictionary_terms t WHERE t.id=related_term_id)'),
('certification_tracks','publication_status=''published'''),
('certification_topics','publication_status=''published'' AND EXISTS(SELECT 1 FROM public.certification_tracks t WHERE t.id=track_id)'),
('practice_questions','publication_status=''published'' AND EXISTS(SELECT 1 FROM public.certification_topics t WHERE t.id=topic_id)'),
('audit_simulations','publication_status=''published'''),
('simulation_scenarios','publication_status=''published'' AND EXISTS(SELECT 1 FROM public.audit_simulations s WHERE s.id=simulation_id)'),
('simulation_stages','publication_status=''published'' AND EXISTS(SELECT 1 FROM public.simulation_scenarios s WHERE s.id=scenario_id)')
) AS x(name,predicate)
LOOP EXECUTE format('CREATE POLICY %I ON public.%I FOR SELECT TO authenticated USING(public.is_content_editor() OR (%s))',r.name||'_read',r.name,r.predicate); END LOOP;
END $policies$;
DO $personal$
DECLARE r record;
BEGIN
FOR r IN SELECT * FROM (VALUES
('learner_progress','lesson_id uuid NOT NULL REFERENCES public.course_lessons(id), progress_percent integer NOT NULL DEFAULT 0 CHECK(progress_percent BETWEEN 0 AND 100), last_position_seconds integer NOT NULL DEFAULT 0 CHECK(last_position_seconds>=0), UNIQUE(user_id,lesson_id)'),
('assessment_attempts','track_id uuid NOT NULL REFERENCES public.certification_tracks(id), status text NOT NULL DEFAULT ''in_progress'' CHECK(status IN (''in_progress'',''submitted'',''graded'')), score_percent numeric CHECK(score_percent BETWEEN 0 AND 100), started_at timestamptz NOT NULL DEFAULT now(), submitted_at timestamptz, graded_at timestamptz, UNIQUE(id,user_id)'),
('assessment_answers','attempt_id uuid NOT NULL, question_id uuid NOT NULL REFERENCES public.practice_questions(id), answer jsonb NOT NULL, FOREIGN KEY(attempt_id,user_id) REFERENCES public.assessment_attempts(id,user_id), UNIQUE(attempt_id,question_id)'),
('simulation_attempts','scenario_id uuid NOT NULL REFERENCES public.simulation_scenarios(id), status text NOT NULL DEFAULT ''in_progress'' CHECK(status IN (''in_progress'',''submitted'',''graded'')), score_percent numeric CHECK(score_percent BETWEEN 0 AND 100), started_at timestamptz NOT NULL DEFAULT now(), submitted_at timestamptz, UNIQUE(id,user_id), UNIQUE(id,user_id,scenario_id)'),
('simulation_stage_attempts','attempt_id uuid NOT NULL, scenario_id uuid NOT NULL, stage_id uuid NOT NULL, response jsonb NOT NULL DEFAULT ''{}'', reviewer_feedback text, FOREIGN KEY(attempt_id,user_id,scenario_id) REFERENCES public.simulation_attempts(id,user_id,scenario_id), FOREIGN KEY(stage_id,scenario_id) REFERENCES public.simulation_stages(id,scenario_id), UNIQUE(attempt_id,stage_id)')
) AS x(name,body)
LOOP
EXECUTE format('CREATE TABLE public.%I(id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now(), %s)',r.name,r.body);
IF r.name='learner_progress' THEN EXECUTE format('GRANT SELECT,INSERT,UPDATE ON public.%I TO authenticated',r.name); ELSE EXECUTE format('GRANT SELECT ON public.%I TO authenticated',r.name); END IF;
EXECUTE format('GRANT ALL ON public.%I TO service_role',r.name);
EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY',r.name);
EXECUTE format('CREATE INDEX %I ON public.%I(user_id)',r.name||'_owner_idx',r.name);
EXECUTE format('CREATE POLICY %I ON public.%I FOR SELECT TO authenticated USING(user_id=auth.uid())',r.name||'_own_read',r.name);
END LOOP;
END $personal$;
CREATE POLICY learner_progress_insert ON public.learner_progress FOR INSERT TO authenticated WITH CHECK(user_id=auth.uid() AND EXISTS(SELECT 1 FROM public.course_lessons l WHERE l.id=lesson_id));
CREATE POLICY learner_progress_update ON public.learner_progress FOR UPDATE TO authenticated USING(user_id=auth.uid()) WITH CHECK(user_id=auth.uid() AND EXISTS(SELECT 1 FROM public.course_lessons l WHERE l.id=lesson_id));
DO $tenant$
DECLARE r record; tenant text := 'id uuid PRIMARY KEY DEFAULT gen_random_uuid(), organisation_id uuid NOT NULL REFERENCES public.organisations(id), created_by uuid NOT NULL, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now(), '; engagement_fk text := ', FOREIGN KEY(engagement_id,organisation_id) REFERENCES public.audit_engagements(id,organisation_id)';
BEGIN
FOR r IN SELECT * FROM (VALUES
('audit_engagements','title text NOT NULL, scope text NOT NULL DEFAULT '''', status text NOT NULL DEFAULT ''draft'' CHECK(status IN (''draft'',''active'',''completed'',''archived'')), starts_on date, ends_on date, content_label text NOT NULL DEFAULT ''DEMO'' CHECK(content_label IN (''DEMO'',''CUSTOMER'')), CHECK(ends_on IS NULL OR starts_on IS NULL OR ends_on>=starts_on)'),
('risk_assessments','engagement_id uuid NOT NULL, title text NOT NULL, description text NOT NULL DEFAULT '''', likelihood smallint NOT NULL CHECK(likelihood BETWEEN 1 AND 5), impact smallint NOT NULL CHECK(impact BETWEEN 1 AND 5), risk_score smallint GENERATED ALWAYS AS(likelihood*impact) STORED, UNIQUE(id,organisation_id,engagement_id)'),
('control_tests','engagement_id uuid NOT NULL, control_id uuid NOT NULL REFERENCES public.controls(id), risk_assessment_id uuid, test_type text NOT NULL CHECK(test_type IN (''design'',''operating_effectiveness'')), procedure text NOT NULL DEFAULT '''', result text NOT NULL DEFAULT ''not_tested'' CHECK(result IN (''not_tested'',''pass'',''fail'',''inconclusive'')), tested_at timestamptz, FOREIGN KEY(risk_assessment_id,organisation_id,engagement_id) REFERENCES public.risk_assessments(id,organisation_id,engagement_id), UNIQUE(id,organisation_id,engagement_id)'),
('audit_findings','engagement_id uuid NOT NULL, control_test_id uuid, title text NOT NULL, description text NOT NULL DEFAULT '''', severity text NOT NULL CHECK(severity IN (''low'',''medium'',''high'',''critical'')), status text NOT NULL DEFAULT ''open'' CHECK(status IN (''open'',''in_remediation'',''closed'')), FOREIGN KEY(control_test_id,organisation_id,engagement_id) REFERENCES public.control_tests(id,organisation_id,engagement_id), UNIQUE(id,organisation_id,engagement_id)'),
('evidence_metadata','engagement_id uuid NOT NULL, title text NOT NULL, original_filename text NOT NULL, bucket_id text NOT NULL DEFAULT ''audit-evidence'' CHECK(bucket_id=''audit-evidence''), object_path text NOT NULL UNIQUE, mime_type text NOT NULL, byte_size bigint NOT NULL CHECK(byte_size>=0), sha256 text CHECK(sha256 ~ ''^[a-f0-9]{64}$''), classification text NOT NULL DEFAULT ''confidential'' CHECK(classification IN (''internal'',''confidential'',''restricted'')), upload_status text NOT NULL DEFAULT ''pending'' CHECK(upload_status IN (''pending'',''uploaded'',''quarantined'')), UNIQUE(id,organisation_id,engagement_id), CHECK(object_path=organisation_id::text || ''/'' || engagement_id::text || ''/'' || id::text)'),
('evidence_references','engagement_id uuid NOT NULL, evidence_id uuid NOT NULL, control_test_id uuid, finding_id uuid, requirement_id uuid REFERENCES public.framework_requirements(id), notes text NOT NULL DEFAULT '''', FOREIGN KEY(evidence_id,organisation_id,engagement_id) REFERENCES public.evidence_metadata(id,organisation_id,engagement_id), FOREIGN KEY(control_test_id,organisation_id,engagement_id) REFERENCES public.control_tests(id,organisation_id,engagement_id), FOREIGN KEY(finding_id,organisation_id,engagement_id) REFERENCES public.audit_findings(id,organisation_id,engagement_id), CHECK(num_nonnulls(control_test_id,finding_id,requirement_id)=1)'),
('remediation_actions','engagement_id uuid NOT NULL, finding_id uuid NOT NULL, assigned_to uuid, action text NOT NULL, due_on date, status text NOT NULL DEFAULT ''open'' CHECK(status IN (''open'',''in_progress'',''awaiting_review'',''closed'')), completed_at timestamptz, FOREIGN KEY(finding_id,organisation_id,engagement_id) REFERENCES public.audit_findings(id,organisation_id,engagement_id), FOREIGN KEY(organisation_id,assigned_to) REFERENCES public.organisation_members(organisation_id,user_id), UNIQUE(id,organisation_id,engagement_id)'),
('remediation_updates','engagement_id uuid NOT NULL, remediation_id uuid NOT NULL, notes text NOT NULL, FOREIGN KEY(remediation_id,organisation_id,engagement_id) REFERENCES public.remediation_actions(id,organisation_id,engagement_id)')
) AS x(name,body)
LOOP
EXECUTE format('CREATE TABLE public.%I(%s%s%s, FOREIGN KEY(organisation_id,created_by) REFERENCES public.organisation_members(organisation_id,user_id), UNIQUE(id,organisation_id))',r.name,tenant,r.body,CASE WHEN r.name='audit_engagements' THEN '' ELSE engagement_fk END);
IF r.name='evidence_metadata' THEN EXECUTE format('GRANT SELECT ON public.%I TO authenticated',r.name); ELSE EXECUTE format('GRANT SELECT,INSERT,UPDATE ON public.%I TO authenticated',r.name); END IF;
EXECUTE format('GRANT ALL ON public.%I TO service_role',r.name);
EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY',r.name);
EXECUTE format('CREATE INDEX %I ON public.%I(organisation_id)',r.name||'_org_idx',r.name);
EXECUTE format('CREATE POLICY %I ON public.%I FOR SELECT TO authenticated USING(public.is_org_member(organisation_id))',r.name||'_read',r.name);
IF r.name<>'evidence_metadata' THEN
EXECUTE format('CREATE POLICY %I ON public.%I FOR INSERT TO authenticated WITH CHECK(created_by=auth.uid() AND public.has_org_role(organisation_id,ARRAY[''owner'',''admin'',''auditor'']::public.organisation_role[]))',r.name||'_insert',r.name);
EXECUTE format('CREATE POLICY %I ON public.%I FOR UPDATE TO authenticated USING(public.has_org_role(organisation_id,ARRAY[''owner'',''admin'',''auditor'']::public.organisation_role[])) WITH CHECK(public.has_org_role(organisation_id,ARRAY[''owner'',''admin'',''auditor'']::public.organisation_role[]))',r.name||'_update',r.name);
END IF;
END LOOP;
END $tenant$;
CREATE FUNCTION public.stamp_auditverse_record() RETURNS trigger LANGUAGE plpgsql SET search_path='' AS $$ BEGIN NEW.updated_at=now(); IF TG_ARGV[0]='tenant' THEN IF NEW.organisation_id IS DISTINCT FROM OLD.organisation_id OR NEW.created_by IS DISTINCT FROM OLD.created_by THEN RAISE EXCEPTION 'Ownership cannot be changed' USING ERRCODE='42501'; END IF; IF TG_TABLE_NAME<>'audit_engagements' THEN IF NEW.engagement_id IS DISTINCT FROM OLD.engagement_id THEN RAISE EXCEPTION 'Engagement cannot be changed' USING ERRCODE='42501'; END IF; END IF; END IF; RETURN NEW; END $$;
REVOKE ALL ON FUNCTION public.stamp_auditverse_record() FROM PUBLIC,anon,authenticated;
DO $triggers$
DECLARE r record;
BEGIN
FOR r IN SELECT c.table_name, EXISTS(SELECT 1 FROM information_schema.columns t WHERE t.table_schema='public' AND t.table_name=c.table_name AND t.column_name='organisation_id') AS tenant FROM information_schema.columns c WHERE c.table_schema='public' AND c.column_name='updated_at'
LOOP EXECUTE format('CREATE TRIGGER %I BEFORE UPDATE ON public.%I FOR EACH ROW EXECUTE FUNCTION public.stamp_auditverse_record(%L)',r.table_name||'_updated',r.table_name,CASE WHEN r.tenant AND r.table_name<>'organisations' THEN 'tenant' ELSE 'normal' END); END LOOP;
END $triggers$;
CREATE POLICY evidence_objects_read ON storage.objects FOR SELECT TO authenticated USING(bucket_id='audit-evidence' AND EXISTS(SELECT 1 FROM public.evidence_metadata e WHERE e.object_path=name AND e.bucket_id=storage.objects.bucket_id AND e.upload_status='uploaded' AND public.is_org_member(e.organisation_id)));
CREATE POLICY evidence_objects_insert ON storage.objects FOR INSERT TO authenticated WITH CHECK(bucket_id='audit-evidence' AND EXISTS(SELECT 1 FROM public.evidence_metadata e WHERE e.object_path=name AND e.bucket_id=storage.objects.bucket_id AND e.created_by=auth.uid() AND e.upload_status='pending' AND public.has_org_role(e.organisation_id,ARRAY['owner','admin','auditor']::public.organisation_role[])));
DO $indexes$
DECLARE r record; cols text;
BEGIN
FOR r IN SELECT c.conname,c.conrelid,c.conkey FROM pg_constraint c JOIN pg_class t ON t.oid=c.conrelid JOIN pg_namespace n ON n.oid=t.relnamespace WHERE n.nspname='public' AND c.contype='f'
LOOP
SELECT string_agg(quote_ident(a.attname),',' ORDER BY k.ord) INTO cols FROM unnest(r.conkey) WITH ORDINALITY k(num,ord) JOIN pg_attribute a ON a.attrelid=r.conrelid AND a.attnum=k.num;
EXECUTE format('CREATE INDEX IF NOT EXISTS %I ON %s(%s)',left(r.conname,55)||'_idx',r.conrelid::regclass,cols);
END LOOP;
END $indexes$;
COMMENT ON TABLE public.framework_versions IS 'Unverified summaries are not official requirements; preserve source, version, jurisdiction and effective dates. Reviewed does not imply regulator endorsement.';
COMMENT ON TABLE public.learner_progress IS 'Self-reported progress, never an authoritative certification result.';
COMMENT ON TABLE public.practice_question_keys IS 'Restricted answer keys. Scoring is a future authenticated server workflow.';
COMMENT ON TABLE public.organisation_members IS 'Membership and role writes require trusted administration; no client self-promotion.';
COMMENT ON TABLE public.evidence_metadata IS 'Private immutable object registry. Client reads only; trusted server registers and finalises uploads after validation and scanning.';
COMMENT ON TABLE public.assessment_attempts IS 'Client read-own only. Trusted server must create, validate question-track membership, submit and grade attempts.';
COMMENT ON TABLE public.simulation_attempts IS 'Client read-own only. Trusted server must manage attempts and grading.';