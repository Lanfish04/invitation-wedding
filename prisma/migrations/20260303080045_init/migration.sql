/*
  Warnings:

  - Changed the type of `attendance` on the `Guest` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "Guest" DROP COLUMN "attendance",
ADD COLUMN     "attendance" BOOLEAN NOT NULL;
