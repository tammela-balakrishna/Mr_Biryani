ALTER TABLE payments ADD COLUMN tendered_amount NUMERIC(12,2);

UPDATE payments SET tendered_amount = amount;

ALTER TABLE payments
    ADD CONSTRAINT payments_tendered_amount_check
    CHECK (tendered_amount IS NULL OR tendered_amount >= amount);
