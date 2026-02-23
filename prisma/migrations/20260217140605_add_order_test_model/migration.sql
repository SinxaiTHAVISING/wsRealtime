-- CreateTable
CREATE TABLE "order" (
    "storeId" TEXT NOT NULL,
    "total" INTEGER NOT NULL,
    "status" TEXT NOT NULL,

    CONSTRAINT "order_pkey" PRIMARY KEY ("storeId")
);
