-- DropForeignKey
ALTER TABLE `UserLogin` DROP FOREIGN KEY `UserLogin_userId_fkey`;

-- DropIndex
DROP INDEX `UserLogin_userId_fkey` ON `UserLogin`;

-- AlterTable
ALTER TABLE `Watchlist` ADD COLUMN `status` ENUM('TO_WATCH', 'WATCHED') NOT NULL DEFAULT 'TO_WATCH';

-- AddForeignKey
ALTER TABLE `UserLogin` ADD CONSTRAINT `UserLogin_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
