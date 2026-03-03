/*
  Warnings:

  - Added the required column `guestCount` to the `Guest` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Guest" ADD COLUMN     "guestCount" INTEGER NOT NULL;
