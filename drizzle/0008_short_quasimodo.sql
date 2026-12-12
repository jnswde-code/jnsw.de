CREATE TABLE `admin_document_chunks` (
	`id` text PRIMARY KEY NOT NULL,
	`document_id` text NOT NULL,
	`chunk_index` integer NOT NULL,
	`data_base64` text NOT NULL,
	FOREIGN KEY (`document_id`) REFERENCES `admin_documents`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `admin_document_chunks_doc_idx` ON `admin_document_chunks` (`document_id`,`chunk_index`);--> statement-breakpoint
CREATE TABLE `admin_documents` (
	`id` text PRIMARY KEY NOT NULL,
	`uploaded_by_user_id` text NOT NULL,
	`title` text NOT NULL,
	`category` text DEFAULT 'businessplan' NOT NULL,
	`summary` text DEFAULT '' NOT NULL,
	`file_name` text NOT NULL,
	`content_type` text NOT NULL,
	`size` integer NOT NULL,
	`chunk_count` integer NOT NULL,
	`sha256` text NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	FOREIGN KEY (`uploaded_by_user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `admin_documents_uploaded_by_idx` ON `admin_documents` (`uploaded_by_user_id`);--> statement-breakpoint
CREATE INDEX `admin_documents_created_at_idx` ON `admin_documents` (`created_at`);