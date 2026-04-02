## About

This app demonstrates the Luhn algorithm, a checksum formula used to validate identification numbers such as credit card numbers.

## How it works

1. Start from the rightmost digit.
2. Double every second digit moving left.
3. If a doubled value is greater than 9, subtract 9 from it.
4. Add all digits together.
5. If the total is divisible by 10, the number is valid.

## Purpose

- Validate number formats
- Check whether a number passes the Luhn test
- Provide a simple example of checksum-based verification

## Notes

This app is for validation only. It does not verify whether a number is active, real, or issued by a financial institution.
