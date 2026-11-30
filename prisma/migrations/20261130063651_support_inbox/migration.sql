-- CreateTable
CREATE TABLE `SupportCustomer` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `envatoUsername` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `status` ENUM('open', 'solved') NOT NULL DEFAULT 'open',
    `lastMessageAt` DATETIME(3) NULL,
    `adminReadAt` DATETIME(3) NULL,
    `customerReadAt` DATETIME(3) NULL,
    `adminEmailedAt` DATETIME(3) NULL,
    `customerEmailedAt` DATETIME(3) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `SupportCustomer_envatoUsername_key`(`envatoUsername`),
    INDEX `SupportCustomer_status_lastMessageAt_idx`(`status`, `lastMessageAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `SupportLicense` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `codeHash` VARCHAR(191) NOT NULL,
    `codeLast4` VARCHAR(4) NOT NULL,
    `customerId` INTEGER NOT NULL,
    `itemId` INTEGER NOT NULL,
    `itemName` VARCHAR(191) NOT NULL,
    `license` VARCHAR(191) NOT NULL,
    `soldAt` DATETIME(3) NOT NULL,
    `supportedUntil` DATETIME(3) NULL,
    `verifiedAt` DATETIME(3) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `SupportLicense_codeHash_key`(`codeHash`),
    INDEX `SupportLicense_customerId_idx`(`customerId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `SupportMessage` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `customerId` INTEGER NOT NULL,
    `sender` ENUM('customer', 'admin', 'system') NOT NULL,
    `body` TEXT NOT NULL,
    `licenseId` INTEGER NULL,
    `attachmentUrl` VARCHAR(1024) NOT NULL DEFAULT '',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `SupportMessage_customerId_id_idx`(`customerId`, `id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `SupportSession` (
    `id` VARCHAR(191) NOT NULL,
    `customerId` INTEGER NOT NULL,
    `expiresAt` DATETIME(3) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `SupportSession_customerId_idx`(`customerId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `SupportLicense` ADD CONSTRAINT `SupportLicense_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `SupportCustomer`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `SupportMessage` ADD CONSTRAINT `SupportMessage_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `SupportCustomer`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `SupportMessage` ADD CONSTRAINT `SupportMessage_licenseId_fkey` FOREIGN KEY (`licenseId`) REFERENCES `SupportLicense`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `SupportSession` ADD CONSTRAINT `SupportSession_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `SupportCustomer`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
