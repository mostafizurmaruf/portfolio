-- Contact banner text is now static in Footer.tsx
ALTER TABLE `Contact` DROP COLUMN `heading`,
    DROP COLUMN `headingHighlight`,
    DROP COLUMN `description`,
    DROP COLUMN `footerTagline`;
