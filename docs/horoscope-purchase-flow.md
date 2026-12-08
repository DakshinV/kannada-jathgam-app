# Horoscope report purchase flow

The report cards on `FullHoroscopePurchasePage` retain their existing content
and **Buy Now** / **Preview** controls. Marriage and Love open the purchase
sheet with father name, mother name, mobile number, GST breakdown, and total
amount. Required fields and the 10-digit mobile number are validated before
checkout.

For the One Page Horoscope card, Buy Now generates a PDF from the current
`horoscopedata` passed by the horoscope screen and saves it locally without
starting Razorpay. The file is named `Horoscope_<sign>_<local-date>.pdf`.
Android reports the saved file through Download Manager; iOS shows its saved
Documents path. The current Rasi chart, Navamsa chart, planet positions,
birth details, dasha, nakshatra guidance, and dosha values are included.
Generation or save failures show an alert; this direct download does not upload
horoscope data to the server.

Marriage and Love reports use the existing customer-insert, Razorpay order,
payment-verification, and payment-status APIs. If a verified payment-status
update fails, the transaction remains pending so the user can retry without
starting another charge.

Preview continues to open the sample PDF for the selected report.

## Other reports

Ruthu and Year-Prediction-25 remain blocked before payment because the
corresponding PDF/report generation workflows are unavailable. Year Prediction
is not mapped to another product's generator.

The component reads the saved customer and birth details from AsyncStorage and
accepts route-provided customer details as a fallback. Payment credentials and
API configuration should remain in the existing app/backend configuration.

## Verification

`FullHoroscopePurchasePage.test.tsx` covers the one-page PDF action and its
failure feedback, plus the purchase sheet, payment summary, input validation,
preview navigation, and unsupported-report payment blocking.
