ALTER TABLE `app_orders` ADD `shipping_address` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `shop_settings` ADD `lao_thai_exchange_config` text;--> statement-breakpoint
ALTER TABLE `shop_settings` ADD `thai_lao_exchange_config` text;--> statement-breakpoint
ALTER TABLE `shop_settings` ADD `site_texts` text;--> statement-breakpoint
ALTER TABLE `works` ADD `price` real DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `works` ADD `sizes` text DEFAULT '[]' NOT NULL;