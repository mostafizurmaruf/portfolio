-- CreateTable
CREATE TABLE `Theme` (
    `id` INTEGER NOT NULL DEFAULT 1,
    `brandColor` VARCHAR(7) NOT NULL DEFAULT '#2B004F',
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
