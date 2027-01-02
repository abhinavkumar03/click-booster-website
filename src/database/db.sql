CREATE TABLE leads (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(30) NOT NULL,

    company VARCHAR(150) DEFAULT NULL,
    service VARCHAR(100) NOT NULL,
    message TEXT NOT NULL,

    utm_source VARCHAR(255) DEFAULT NULL,
    utm_medium VARCHAR(255) DEFAULT NULL,
    utm_campaign VARCHAR(255) DEFAULT NULL,
    utm_content VARCHAR(255) DEFAULT NULL,
    utm_term VARCHAR(255) DEFAULT NULL,

    landing_page TEXT DEFAULT NULL,
    referrer TEXT DEFAULT NULL,

    fbp VARCHAR(255) DEFAULT NULL,
    fbc VARCHAR(255) DEFAULT NULL,

    status VARCHAR(30) NOT NULL DEFAULT 'new',

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    INDEX idx_leads_email (email),
    INDEX idx_leads_created_at (created_at),
    INDEX idx_leads_status (status)

) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_unicode_ci;

ALTER TABLE leads
ADD COLUMN budget VARCHAR(100) DEFAULT NULL AFTER service,
ADD COLUMN consent TINYINT(1) NOT NULL DEFAULT 0 AFTER message,
ADD COLUMN consent_at TIMESTAMP NULL DEFAULT NULL AFTER consent;


CREATE TABLE lead_rate_limits (
    ip_hash CHAR(64) NOT NULL PRIMARY KEY,
    window_started_at DATETIME NOT NULL,
    request_count INT UNSIGNED NOT NULL DEFAULT 1,
    INDEX idx_window_started_at (window_started_at)
) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_unicode_ci;

-- reset the table
DELETE FROM lead_rate_limits;

CREATE TABLE admin_login_rate_limits (
    ip_hash CHAR(64) NOT NULL PRIMARY KEY,
    window_started_at DATETIME NOT NULL,
    attempt_count INT UNSIGNED NOT NULL DEFAULT 1,
    INDEX idx_window_started_at (window_started_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

ALTER TABLE leads
ADD COLUMN deleted_at TIMESTAMP NULL DEFAULT NULL,
ADD INDEX idx_leads_deleted_at (deleted_at);

CREATE TABLE lead_audit_logs (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    lead_id BIGINT UNSIGNED NOT NULL,
    action VARCHAR(50) NOT NULL,
    previous_status VARCHAR(30) DEFAULT NULL,
    performed_by VARCHAR(255) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_audit_lead_id (lead_id),
    INDEX idx_audit_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

ALTER TABLE lead_audit_logs
ADD COLUMN new_status VARCHAR(30) DEFAULT NULL
AFTER previous_status;