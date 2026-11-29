-- CreateTable
CREATE TABLE `Profile` (
    `id` INTEGER NOT NULL DEFAULT 1,
    `name` VARCHAR(191) NOT NULL,
    `role` VARCHAR(191) NOT NULL,
    `availability` VARCHAR(191) NOT NULL,
    `workModes` JSON NOT NULL,
    `headlinePrefix` VARCHAR(191) NOT NULL,
    `headlineHighlight` VARCHAR(191) NOT NULL,
    `headlineSuffix` VARCHAR(191) NOT NULL,
    `description` TEXT NOT NULL,
    `heroImage` VARCHAR(1024) NOT NULL,
    `heroStats` JSON NOT NULL,
    `heroChips` JSON NOT NULL,
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `About` (
    `id` INTEGER NOT NULL DEFAULT 1,
    `eyebrow` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `description` TEXT NOT NULL,
    `avatarUrl` VARCHAR(1024) NOT NULL,
    `location` VARCHAR(191) NOT NULL,
    `bio` JSON NOT NULL,
    `traits` JSON NOT NULL,
    `stats` JSON NOT NULL,
    `focusAreas` JSON NOT NULL,
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Contact` (
    `id` INTEGER NOT NULL DEFAULT 1,
    `email` VARCHAR(191) NOT NULL,
    `whatsapp` VARCHAR(191) NOT NULL,
    `resumeUrl` VARCHAR(1024) NOT NULL,
    `heading` VARCHAR(191) NOT NULL,
    `headingHighlight` VARCHAR(191) NOT NULL,
    `description` TEXT NOT NULL,
    `footerTagline` TEXT NOT NULL,
    `location` VARCHAR(191) NOT NULL,
    `socials` JSON NOT NULL,
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Project` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `slug` VARCHAR(191) NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `category` VARCHAR(191) NOT NULL,
    `tagline` VARCHAR(191) NOT NULL,
    `year` VARCHAR(191) NOT NULL,
    `cover` VARCHAR(1024) NOT NULL,
    `device` ENUM('desktop', 'mobile') NOT NULL DEFAULT 'desktop',
    `tech` JSON NOT NULL,
    `liveUrl` VARCHAR(1024) NOT NULL,
    `githubUrl` VARCHAR(1024) NOT NULL,
    `description` TEXT NOT NULL,
    `challenge` TEXT NOT NULL,
    `outcome` TEXT NOT NULL,
    `metrics` JSON NOT NULL,
    `features` JSON NOT NULL,
    `architecture` TEXT NOT NULL,
    `role` VARCHAR(191) NOT NULL,
    `duration` VARCHAR(191) NOT NULL,
    `sortOrder` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Project_slug_key`(`slug`),
    INDEX `Project_sortOrder_idx`(`sortOrder`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Experience` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `role` VARCHAR(191) NOT NULL,
    `company` VARCHAR(191) NOT NULL,
    `location` VARCHAR(191) NOT NULL,
    `period` VARCHAR(191) NOT NULL,
    `current` BOOLEAN NOT NULL DEFAULT false,
    `highlights` JSON NOT NULL,
    `tech` JSON NOT NULL,
    `sortOrder` INTEGER NOT NULL DEFAULT 0,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `Experience_sortOrder_idx`(`sortOrder`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

