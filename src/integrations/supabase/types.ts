export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      assessment_answers: {
        Row: {
          answer: Json
          attempt_id: string
          created_at: string
          id: string
          question_id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          answer: Json
          attempt_id: string
          created_at?: string
          id?: string
          question_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          answer?: Json
          attempt_id?: string
          created_at?: string
          id?: string
          question_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "assessment_answers_attempt_id_user_id_fkey"
            columns: ["attempt_id", "user_id"]
            isOneToOne: false
            referencedRelation: "assessment_attempts"
            referencedColumns: ["id", "user_id"]
          },
          {
            foreignKeyName: "assessment_answers_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "practice_questions"
            referencedColumns: ["id"]
          },
        ]
      }
      assessment_attempts: {
        Row: {
          created_at: string
          graded_at: string | null
          id: string
          score_percent: number | null
          started_at: string
          status: string
          submitted_at: string | null
          track_id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          graded_at?: string | null
          id?: string
          score_percent?: number | null
          started_at?: string
          status?: string
          submitted_at?: string | null
          track_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          graded_at?: string | null
          id?: string
          score_percent?: number | null
          started_at?: string
          status?: string
          submitted_at?: string | null
          track_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "assessment_attempts_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "certification_tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_engagements: {
        Row: {
          content_label: string
          created_at: string
          created_by: string
          ends_on: string | null
          id: string
          organisation_id: string
          scope: string
          starts_on: string | null
          status: string
          title: string
          updated_at: string
        }
        Insert: {
          content_label?: string
          created_at?: string
          created_by: string
          ends_on?: string | null
          id?: string
          organisation_id: string
          scope?: string
          starts_on?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          content_label?: string
          created_at?: string
          created_by?: string
          ends_on?: string | null
          id?: string
          organisation_id?: string
          scope?: string
          starts_on?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "audit_engagements_organisation_id_created_by_fkey"
            columns: ["organisation_id", "created_by"]
            isOneToOne: false
            referencedRelation: "organisation_members"
            referencedColumns: ["organisation_id", "user_id"]
          },
          {
            foreignKeyName: "audit_engagements_organisation_id_fkey"
            columns: ["organisation_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_findings: {
        Row: {
          control_test_id: string | null
          created_at: string
          created_by: string
          description: string
          engagement_id: string
          id: string
          organisation_id: string
          severity: string
          status: string
          title: string
          updated_at: string
        }
        Insert: {
          control_test_id?: string | null
          created_at?: string
          created_by: string
          description?: string
          engagement_id: string
          id?: string
          organisation_id: string
          severity: string
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          control_test_id?: string | null
          created_at?: string
          created_by?: string
          description?: string
          engagement_id?: string
          id?: string
          organisation_id?: string
          severity?: string
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "audit_findings_control_test_id_organisation_id_engagement__fkey"
            columns: ["control_test_id", "organisation_id", "engagement_id"]
            isOneToOne: false
            referencedRelation: "control_tests"
            referencedColumns: ["id", "organisation_id", "engagement_id"]
          },
          {
            foreignKeyName: "audit_findings_engagement_id_organisation_id_fkey"
            columns: ["engagement_id", "organisation_id"]
            isOneToOne: false
            referencedRelation: "audit_engagements"
            referencedColumns: ["id", "organisation_id"]
          },
          {
            foreignKeyName: "audit_findings_organisation_id_created_by_fkey"
            columns: ["organisation_id", "created_by"]
            isOneToOne: false
            referencedRelation: "organisation_members"
            referencedColumns: ["organisation_id", "user_id"]
          },
          {
            foreignKeyName: "audit_findings_organisation_id_fkey"
            columns: ["organisation_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_simulations: {
        Row: {
          content_label: string
          created_at: string
          description: string
          difficulty: string | null
          id: string
          publication_status: string
          slug: string
          title: string
          updated_at: string
        }
        Insert: {
          content_label?: string
          created_at?: string
          description?: string
          difficulty?: string | null
          id?: string
          publication_status?: string
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          content_label?: string
          created_at?: string
          description?: string
          difficulty?: string | null
          id?: string
          publication_status?: string
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      certification_topics: {
        Row: {
          content_label: string
          created_at: string
          id: string
          position: number
          publication_status: string
          slug: string
          source_url: string | null
          title: string
          track_id: string
          updated_at: string
          weight_percent: number | null
        }
        Insert: {
          content_label?: string
          created_at?: string
          id?: string
          position?: number
          publication_status?: string
          slug: string
          source_url?: string | null
          title: string
          track_id: string
          updated_at?: string
          weight_percent?: number | null
        }
        Update: {
          content_label?: string
          created_at?: string
          id?: string
          position?: number
          publication_status?: string
          slug?: string
          source_url?: string | null
          title?: string
          track_id?: string
          updated_at?: string
          weight_percent?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "certification_topics_track_id_fkey"
            columns: ["track_id"]
            isOneToOne: false
            referencedRelation: "certification_tracks"
            referencedColumns: ["id"]
          },
        ]
      }
      certification_tracks: {
        Row: {
          awarding_body: string
          content_label: string
          created_at: string
          disclaimer: string
          effective_from: string | null
          effective_until: string | null
          id: string
          jurisdiction: string | null
          publication_status: string
          slug: string
          source_url: string
          syllabus_version: string
          title: string
          updated_at: string
        }
        Insert: {
          awarding_body: string
          content_label?: string
          created_at?: string
          disclaimer?: string
          effective_from?: string | null
          effective_until?: string | null
          id?: string
          jurisdiction?: string | null
          publication_status?: string
          slug: string
          source_url: string
          syllabus_version: string
          title: string
          updated_at?: string
        }
        Update: {
          awarding_body?: string
          content_label?: string
          created_at?: string
          disclaimer?: string
          effective_from?: string | null
          effective_until?: string | null
          id?: string
          jurisdiction?: string | null
          publication_status?: string
          slug?: string
          source_url?: string
          syllabus_version?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      control_tests: {
        Row: {
          control_id: string
          created_at: string
          created_by: string
          engagement_id: string
          id: string
          organisation_id: string
          procedure: string
          result: string
          risk_assessment_id: string | null
          test_type: string
          tested_at: string | null
          updated_at: string
        }
        Insert: {
          control_id: string
          created_at?: string
          created_by: string
          engagement_id: string
          id?: string
          organisation_id: string
          procedure?: string
          result?: string
          risk_assessment_id?: string | null
          test_type: string
          tested_at?: string | null
          updated_at?: string
        }
        Update: {
          control_id?: string
          created_at?: string
          created_by?: string
          engagement_id?: string
          id?: string
          organisation_id?: string
          procedure?: string
          result?: string
          risk_assessment_id?: string | null
          test_type?: string
          tested_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "control_tests_control_id_fkey"
            columns: ["control_id"]
            isOneToOne: false
            referencedRelation: "controls"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "control_tests_engagement_id_organisation_id_fkey"
            columns: ["engagement_id", "organisation_id"]
            isOneToOne: false
            referencedRelation: "audit_engagements"
            referencedColumns: ["id", "organisation_id"]
          },
          {
            foreignKeyName: "control_tests_organisation_id_created_by_fkey"
            columns: ["organisation_id", "created_by"]
            isOneToOne: false
            referencedRelation: "organisation_members"
            referencedColumns: ["organisation_id", "user_id"]
          },
          {
            foreignKeyName: "control_tests_organisation_id_fkey"
            columns: ["organisation_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "control_tests_risk_assessment_id_organisation_id_engagemen_fkey"
            columns: ["risk_assessment_id", "organisation_id", "engagement_id"]
            isOneToOne: false
            referencedRelation: "risk_assessments"
            referencedColumns: ["id", "organisation_id", "engagement_id"]
          },
        ]
      }
      controls: {
        Row: {
          content_label: string
          control_domain: string | null
          created_at: string
          description: string
          id: string
          publication_status: string
          slug: string
          title: string
          updated_at: string
        }
        Insert: {
          content_label?: string
          control_domain?: string | null
          created_at?: string
          description?: string
          id?: string
          publication_status?: string
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          content_label?: string
          control_domain?: string | null
          created_at?: string
          description?: string
          id?: string
          publication_status?: string
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      course_lessons: {
        Row: {
          body: string
          content_label: string
          created_at: string
          duration_minutes: number | null
          id: string
          module_id: string
          position: number
          publication_status: string
          slug: string
          title: string
          updated_at: string
        }
        Insert: {
          body?: string
          content_label?: string
          created_at?: string
          duration_minutes?: number | null
          id?: string
          module_id: string
          position?: number
          publication_status?: string
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          body?: string
          content_label?: string
          created_at?: string
          duration_minutes?: number | null
          id?: string
          module_id?: string
          position?: number
          publication_status?: string
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_lessons_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "course_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      course_modules: {
        Row: {
          content_label: string
          course_id: string
          created_at: string
          id: string
          position: number
          publication_status: string
          slug: string
          title: string
          updated_at: string
        }
        Insert: {
          content_label?: string
          course_id: string
          created_at?: string
          id?: string
          position?: number
          publication_status?: string
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          content_label?: string
          course_id?: string
          created_at?: string
          id?: string
          position?: number
          publication_status?: string
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_modules_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "learning_courses"
            referencedColumns: ["id"]
          },
        ]
      }
      dictionary_related_terms: {
        Row: {
          created_at: string
          id: string
          related_term_id: string
          relationship: string
          term_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          related_term_id: string
          relationship?: string
          term_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          related_term_id?: string
          relationship?: string
          term_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "dictionary_related_terms_related_term_id_fkey"
            columns: ["related_term_id"]
            isOneToOne: false
            referencedRelation: "dictionary_terms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dictionary_related_terms_term_id_fkey"
            columns: ["term_id"]
            isOneToOne: false
            referencedRelation: "dictionary_terms"
            referencedColumns: ["id"]
          },
        ]
      }
      dictionary_synonyms: {
        Row: {
          created_at: string
          id: string
          synonym: string
          term_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          synonym: string
          term_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          synonym?: string
          term_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "dictionary_synonyms_term_id_fkey"
            columns: ["term_id"]
            isOneToOne: false
            referencedRelation: "dictionary_terms"
            referencedColumns: ["id"]
          },
        ]
      }
      dictionary_terms: {
        Row: {
          acronym: string | null
          content_label: string
          created_at: string
          definition: string
          domain: string | null
          id: string
          publication_status: string
          slug: string
          source_references: Json
          source_url: string | null
          title: string
          updated_at: string
        }
        Insert: {
          acronym?: string | null
          content_label?: string
          created_at?: string
          definition: string
          domain?: string | null
          id?: string
          publication_status?: string
          slug: string
          source_references?: Json
          source_url?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          acronym?: string | null
          content_label?: string
          created_at?: string
          definition?: string
          domain?: string | null
          id?: string
          publication_status?: string
          slug?: string
          source_references?: Json
          source_url?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      evidence_metadata: {
        Row: {
          bucket_id: string
          byte_size: number
          classification: string
          created_at: string
          created_by: string
          engagement_id: string
          id: string
          mime_type: string
          object_path: string
          organisation_id: string
          original_filename: string
          sha256: string | null
          title: string
          updated_at: string
          upload_status: string
        }
        Insert: {
          bucket_id?: string
          byte_size: number
          classification?: string
          created_at?: string
          created_by: string
          engagement_id: string
          id?: string
          mime_type: string
          object_path: string
          organisation_id: string
          original_filename: string
          sha256?: string | null
          title: string
          updated_at?: string
          upload_status?: string
        }
        Update: {
          bucket_id?: string
          byte_size?: number
          classification?: string
          created_at?: string
          created_by?: string
          engagement_id?: string
          id?: string
          mime_type?: string
          object_path?: string
          organisation_id?: string
          original_filename?: string
          sha256?: string | null
          title?: string
          updated_at?: string
          upload_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "evidence_metadata_engagement_id_organisation_id_fkey"
            columns: ["engagement_id", "organisation_id"]
            isOneToOne: false
            referencedRelation: "audit_engagements"
            referencedColumns: ["id", "organisation_id"]
          },
          {
            foreignKeyName: "evidence_metadata_organisation_id_created_by_fkey"
            columns: ["organisation_id", "created_by"]
            isOneToOne: false
            referencedRelation: "organisation_members"
            referencedColumns: ["organisation_id", "user_id"]
          },
          {
            foreignKeyName: "evidence_metadata_organisation_id_fkey"
            columns: ["organisation_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
        ]
      }
      evidence_references: {
        Row: {
          control_test_id: string | null
          created_at: string
          created_by: string
          engagement_id: string
          evidence_id: string
          finding_id: string | null
          id: string
          notes: string
          organisation_id: string
          requirement_id: string | null
          updated_at: string
        }
        Insert: {
          control_test_id?: string | null
          created_at?: string
          created_by: string
          engagement_id: string
          evidence_id: string
          finding_id?: string | null
          id?: string
          notes?: string
          organisation_id: string
          requirement_id?: string | null
          updated_at?: string
        }
        Update: {
          control_test_id?: string | null
          created_at?: string
          created_by?: string
          engagement_id?: string
          evidence_id?: string
          finding_id?: string | null
          id?: string
          notes?: string
          organisation_id?: string
          requirement_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "evidence_references_control_test_id_organisation_id_engage_fkey"
            columns: ["control_test_id", "organisation_id", "engagement_id"]
            isOneToOne: false
            referencedRelation: "control_tests"
            referencedColumns: ["id", "organisation_id", "engagement_id"]
          },
          {
            foreignKeyName: "evidence_references_engagement_id_organisation_id_fkey"
            columns: ["engagement_id", "organisation_id"]
            isOneToOne: false
            referencedRelation: "audit_engagements"
            referencedColumns: ["id", "organisation_id"]
          },
          {
            foreignKeyName: "evidence_references_evidence_id_organisation_id_engagement_fkey"
            columns: ["evidence_id", "organisation_id", "engagement_id"]
            isOneToOne: false
            referencedRelation: "evidence_metadata"
            referencedColumns: ["id", "organisation_id", "engagement_id"]
          },
          {
            foreignKeyName: "evidence_references_finding_id_organisation_id_engagement__fkey"
            columns: ["finding_id", "organisation_id", "engagement_id"]
            isOneToOne: false
            referencedRelation: "audit_findings"
            referencedColumns: ["id", "organisation_id", "engagement_id"]
          },
          {
            foreignKeyName: "evidence_references_organisation_id_created_by_fkey"
            columns: ["organisation_id", "created_by"]
            isOneToOne: false
            referencedRelation: "organisation_members"
            referencedColumns: ["organisation_id", "user_id"]
          },
          {
            foreignKeyName: "evidence_references_organisation_id_fkey"
            columns: ["organisation_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evidence_references_requirement_id_fkey"
            columns: ["requirement_id"]
            isOneToOne: false
            referencedRelation: "framework_requirements"
            referencedColumns: ["id"]
          },
        ]
      }
      framework_requirements: {
        Row: {
          content_label: string
          created_at: string
          framework_version_id: string
          id: string
          publication_status: string
          reference_code: string
          source_locator: string | null
          source_url: string
          summary: string
          title: string
          updated_at: string
        }
        Insert: {
          content_label?: string
          created_at?: string
          framework_version_id: string
          id?: string
          publication_status?: string
          reference_code: string
          source_locator?: string | null
          source_url: string
          summary?: string
          title: string
          updated_at?: string
        }
        Update: {
          content_label?: string
          created_at?: string
          framework_version_id?: string
          id?: string
          publication_status?: string
          reference_code?: string
          source_locator?: string | null
          source_url?: string
          summary?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "framework_requirements_framework_version_id_fkey"
            columns: ["framework_version_id"]
            isOneToOne: false
            referencedRelation: "framework_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      framework_versions: {
        Row: {
          content_label: string
          created_at: string
          effective_from: string | null
          effective_until: string | null
          framework_id: string
          id: string
          jurisdiction: string
          publication_status: string
          reviewed_at: string | null
          reviewed_by: string | null
          source_references: Json
          source_url: string
          updated_at: string
          verification_status: string
          version: string
        }
        Insert: {
          content_label?: string
          created_at?: string
          effective_from?: string | null
          effective_until?: string | null
          framework_id: string
          id?: string
          jurisdiction: string
          publication_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          source_references?: Json
          source_url: string
          updated_at?: string
          verification_status?: string
          version: string
        }
        Update: {
          content_label?: string
          created_at?: string
          effective_from?: string | null
          effective_until?: string | null
          framework_id?: string
          id?: string
          jurisdiction?: string
          publication_status?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          source_references?: Json
          source_url?: string
          updated_at?: string
          verification_status?: string
          version?: string
        }
        Relationships: [
          {
            foreignKeyName: "framework_versions_framework_id_fkey"
            columns: ["framework_id"]
            isOneToOne: false
            referencedRelation: "frameworks"
            referencedColumns: ["id"]
          },
        ]
      }
      frameworks: {
        Row: {
          content_label: string
          created_at: string
          description: string
          id: string
          publication_status: string
          publisher: string
          slug: string
          source_url: string | null
          title: string
          updated_at: string
        }
        Insert: {
          content_label?: string
          created_at?: string
          description?: string
          id?: string
          publication_status?: string
          publisher: string
          slug: string
          source_url?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          content_label?: string
          created_at?: string
          description?: string
          id?: string
          publication_status?: string
          publisher?: string
          slug?: string
          source_url?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      learner_progress: {
        Row: {
          created_at: string
          id: string
          last_position_seconds: number
          lesson_id: string
          progress_percent: number
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          last_position_seconds?: number
          lesson_id: string
          progress_percent?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          last_position_seconds?: number
          lesson_id?: string
          progress_percent?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "learner_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "course_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      learning_courses: {
        Row: {
          content_label: string
          created_at: string
          description: string
          difficulty: string | null
          id: string
          publication_status: string
          slug: string
          source_references: Json
          title: string
          track: string | null
          updated_at: string
        }
        Insert: {
          content_label?: string
          created_at?: string
          description?: string
          difficulty?: string | null
          id?: string
          publication_status?: string
          slug: string
          source_references?: Json
          title: string
          track?: string | null
          updated_at?: string
        }
        Update: {
          content_label?: string
          created_at?: string
          description?: string
          difficulty?: string | null
          id?: string
          publication_status?: string
          slug?: string
          source_references?: Json
          title?: string
          track?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      organisation_members: {
        Row: {
          created_at: string
          organisation_id: string
          role: Database["public"]["Enums"]["organisation_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          organisation_id: string
          role?: Database["public"]["Enums"]["organisation_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          organisation_id?: string
          role?: Database["public"]["Enums"]["organisation_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "organisation_members_organisation_id_fkey"
            columns: ["organisation_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
        ]
      }
      organisations: {
        Row: {
          content_label: string
          created_at: string
          created_by: string
          id: string
          name: string
          updated_at: string
        }
        Insert: {
          content_label?: string
          created_at?: string
          created_by: string
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          content_label?: string
          created_at?: string
          created_by?: string
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      practice_question_keys: {
        Row: {
          correct_answer: Json
          explanation: string
          question_id: string
        }
        Insert: {
          correct_answer: Json
          explanation?: string
          question_id: string
        }
        Update: {
          correct_answer?: Json
          explanation?: string
          question_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "practice_question_keys_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: true
            referencedRelation: "practice_questions"
            referencedColumns: ["id"]
          },
        ]
      }
      practice_questions: {
        Row: {
          content_label: string
          created_at: string
          id: string
          options: Json
          prompt: string
          publication_status: string
          question_type: string
          topic_id: string
          updated_at: string
        }
        Insert: {
          content_label?: string
          created_at?: string
          id?: string
          options: Json
          prompt: string
          publication_status?: string
          question_type?: string
          topic_id: string
          updated_at?: string
        }
        Update: {
          content_label?: string
          created_at?: string
          id?: string
          options?: Json
          prompt?: string
          publication_status?: string
          question_type?: string
          topic_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "practice_questions_topic_id_fkey"
            columns: ["topic_id"]
            isOneToOne: false
            referencedRelation: "certification_topics"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string
          id: string
          preferences: Json
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string
          id: string
          preferences?: Json
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string
          id?: string
          preferences?: Json
          updated_at?: string
        }
        Relationships: []
      }
      remediation_actions: {
        Row: {
          action: string
          assigned_to: string | null
          completed_at: string | null
          created_at: string
          created_by: string
          due_on: string | null
          engagement_id: string
          finding_id: string
          id: string
          organisation_id: string
          status: string
          updated_at: string
        }
        Insert: {
          action: string
          assigned_to?: string | null
          completed_at?: string | null
          created_at?: string
          created_by: string
          due_on?: string | null
          engagement_id: string
          finding_id: string
          id?: string
          organisation_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          action?: string
          assigned_to?: string | null
          completed_at?: string | null
          created_at?: string
          created_by?: string
          due_on?: string | null
          engagement_id?: string
          finding_id?: string
          id?: string
          organisation_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "remediation_actions_engagement_id_organisation_id_fkey"
            columns: ["engagement_id", "organisation_id"]
            isOneToOne: false
            referencedRelation: "audit_engagements"
            referencedColumns: ["id", "organisation_id"]
          },
          {
            foreignKeyName: "remediation_actions_finding_id_organisation_id_engagement__fkey"
            columns: ["finding_id", "organisation_id", "engagement_id"]
            isOneToOne: false
            referencedRelation: "audit_findings"
            referencedColumns: ["id", "organisation_id", "engagement_id"]
          },
          {
            foreignKeyName: "remediation_actions_organisation_id_assigned_to_fkey"
            columns: ["organisation_id", "assigned_to"]
            isOneToOne: false
            referencedRelation: "organisation_members"
            referencedColumns: ["organisation_id", "user_id"]
          },
          {
            foreignKeyName: "remediation_actions_organisation_id_created_by_fkey"
            columns: ["organisation_id", "created_by"]
            isOneToOne: false
            referencedRelation: "organisation_members"
            referencedColumns: ["organisation_id", "user_id"]
          },
          {
            foreignKeyName: "remediation_actions_organisation_id_fkey"
            columns: ["organisation_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
        ]
      }
      remediation_updates: {
        Row: {
          created_at: string
          created_by: string
          engagement_id: string
          id: string
          notes: string
          organisation_id: string
          remediation_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by: string
          engagement_id: string
          id?: string
          notes: string
          organisation_id: string
          remediation_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          engagement_id?: string
          id?: string
          notes?: string
          organisation_id?: string
          remediation_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "remediation_updates_engagement_id_organisation_id_fkey"
            columns: ["engagement_id", "organisation_id"]
            isOneToOne: false
            referencedRelation: "audit_engagements"
            referencedColumns: ["id", "organisation_id"]
          },
          {
            foreignKeyName: "remediation_updates_organisation_id_created_by_fkey"
            columns: ["organisation_id", "created_by"]
            isOneToOne: false
            referencedRelation: "organisation_members"
            referencedColumns: ["organisation_id", "user_id"]
          },
          {
            foreignKeyName: "remediation_updates_organisation_id_fkey"
            columns: ["organisation_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "remediation_updates_remediation_id_organisation_id_engagem_fkey"
            columns: ["remediation_id", "organisation_id", "engagement_id"]
            isOneToOne: false
            referencedRelation: "remediation_actions"
            referencedColumns: ["id", "organisation_id", "engagement_id"]
          },
        ]
      }
      requirement_control_mappings: {
        Row: {
          content_label: string
          control_id: string
          created_at: string
          id: string
          publication_status: string
          rationale: string
          requirement_id: string
          source_url: string | null
          updated_at: string
        }
        Insert: {
          content_label?: string
          control_id: string
          created_at?: string
          id?: string
          publication_status?: string
          rationale?: string
          requirement_id: string
          source_url?: string | null
          updated_at?: string
        }
        Update: {
          content_label?: string
          control_id?: string
          created_at?: string
          id?: string
          publication_status?: string
          rationale?: string
          requirement_id?: string
          source_url?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "requirement_control_mappings_control_id_fkey"
            columns: ["control_id"]
            isOneToOne: false
            referencedRelation: "controls"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "requirement_control_mappings_requirement_id_fkey"
            columns: ["requirement_id"]
            isOneToOne: false
            referencedRelation: "framework_requirements"
            referencedColumns: ["id"]
          },
        ]
      }
      risk_assessments: {
        Row: {
          created_at: string
          created_by: string
          description: string
          engagement_id: string
          id: string
          impact: number
          likelihood: number
          organisation_id: string
          risk_score: number | null
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by: string
          description?: string
          engagement_id: string
          id?: string
          impact: number
          likelihood: number
          organisation_id: string
          risk_score?: number | null
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          description?: string
          engagement_id?: string
          id?: string
          impact?: number
          likelihood?: number
          organisation_id?: string
          risk_score?: number | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "risk_assessments_engagement_id_organisation_id_fkey"
            columns: ["engagement_id", "organisation_id"]
            isOneToOne: false
            referencedRelation: "audit_engagements"
            referencedColumns: ["id", "organisation_id"]
          },
          {
            foreignKeyName: "risk_assessments_organisation_id_created_by_fkey"
            columns: ["organisation_id", "created_by"]
            isOneToOne: false
            referencedRelation: "organisation_members"
            referencedColumns: ["organisation_id", "user_id"]
          },
          {
            foreignKeyName: "risk_assessments_organisation_id_fkey"
            columns: ["organisation_id"]
            isOneToOne: false
            referencedRelation: "organisations"
            referencedColumns: ["id"]
          },
        ]
      }
      simulation_attempts: {
        Row: {
          created_at: string
          id: string
          scenario_id: string
          score_percent: number | null
          started_at: string
          status: string
          submitted_at: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          scenario_id: string
          score_percent?: number | null
          started_at?: string
          status?: string
          submitted_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          scenario_id?: string
          score_percent?: number | null
          started_at?: string
          status?: string
          submitted_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "simulation_attempts_scenario_id_fkey"
            columns: ["scenario_id"]
            isOneToOne: false
            referencedRelation: "simulation_scenarios"
            referencedColumns: ["id"]
          },
        ]
      }
      simulation_scenarios: {
        Row: {
          content_label: string
          created_at: string
          id: string
          narrative: string
          publication_status: string
          simulation_id: string
          slug: string
          title: string
          updated_at: string
        }
        Insert: {
          content_label?: string
          created_at?: string
          id?: string
          narrative?: string
          publication_status?: string
          simulation_id: string
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          content_label?: string
          created_at?: string
          id?: string
          narrative?: string
          publication_status?: string
          simulation_id?: string
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "simulation_scenarios_simulation_id_fkey"
            columns: ["simulation_id"]
            isOneToOne: false
            referencedRelation: "audit_simulations"
            referencedColumns: ["id"]
          },
        ]
      }
      simulation_stage_attempts: {
        Row: {
          attempt_id: string
          created_at: string
          id: string
          response: Json
          reviewer_feedback: string | null
          scenario_id: string
          stage_id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          attempt_id: string
          created_at?: string
          id?: string
          response?: Json
          reviewer_feedback?: string | null
          scenario_id: string
          stage_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          attempt_id?: string
          created_at?: string
          id?: string
          response?: Json
          reviewer_feedback?: string | null
          scenario_id?: string
          stage_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "simulation_stage_attempts_attempt_id_user_id_scenario_id_fkey"
            columns: ["attempt_id", "user_id", "scenario_id"]
            isOneToOne: false
            referencedRelation: "simulation_attempts"
            referencedColumns: ["id", "user_id", "scenario_id"]
          },
          {
            foreignKeyName: "simulation_stage_attempts_stage_id_scenario_id_fkey"
            columns: ["stage_id", "scenario_id"]
            isOneToOne: false
            referencedRelation: "simulation_stages"
            referencedColumns: ["id", "scenario_id"]
          },
        ]
      }
      simulation_stages: {
        Row: {
          content_label: string
          created_at: string
          id: string
          instructions: string
          position: number
          publication_status: string
          scenario_id: string
          slug: string
          title: string
          updated_at: string
        }
        Insert: {
          content_label?: string
          created_at?: string
          id?: string
          instructions?: string
          position?: number
          publication_status?: string
          scenario_id: string
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          content_label?: string
          created_at?: string
          id?: string
          instructions?: string
          position?: number
          publication_status?: string
          scenario_id?: string
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "simulation_stages_scenario_id_fkey"
            columns: ["scenario_id"]
            isOneToOne: false
            referencedRelation: "simulation_scenarios"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_org_role: {
        Args: {
          _organisation_id: string
          _roles: Database["public"]["Enums"]["organisation_role"][]
        }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_content_editor: { Args: never; Returns: boolean }
      is_org_member: { Args: { _organisation_id: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "content_editor" | "learner"
      organisation_role: "owner" | "admin" | "auditor" | "reviewer" | "viewer"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "content_editor", "learner"],
      organisation_role: ["owner", "admin", "auditor", "reviewer", "viewer"],
    },
  },
} as const
