---
title: "Cash on delivery ecommerce: how to run ads that make real profit"
seoTitle: "Cash on Delivery Ecommerce: Run Ads That Make Profit"
description: "How to run Meta ads for a cash on delivery store: refused orders, WhatsApp confirmation, counting delivered sales and teaching Meta who really pays."
date: "2026-12-22"
category: "Ecommerce"
readMinutes: 7
---

In much of the Middle East, North Africa, South Asia and Latin America, a large share of online shoppers prefer to pay cash on delivery. They want to see the product before they pay, they may not have a card, or they simply do not trust a new store yet. Offering cash on delivery (COD) often lifts orders a lot.

It also creates a problem most ad advice ignores: an order is not a sale. Some customers refuse the parcel, do not answer the courier or ordered by mistake. If your ads are judged on orders, the numbers look better than your bank account.

This guide explains how to run ads for a COD store so the profit is real.

## Why is cash on delivery different for ads?

With card payments, the purchase event fires when the money is taken. With COD, Meta sees a "purchase" when the customer submits the order, days before anyone pays. Three things follow:

- **Reported revenue is too high.** Ads Manager counts every order, including the ones that will be refused.
- **Meta learns from the wrong people.** If impulsive buyers who often refuse parcels look the same as real buyers, Meta will happily find more of them.
- **Your real cost per sale is hidden.** You pay for delivery on refused orders too, and sometimes for the return.

The fix is not to drop COD. It is to measure delivered orders and feed that back into your decisions.

## How do you calculate real profit on COD orders?

Start with your delivery rate: the share of orders that are actually delivered and paid. Track it every week, by product and by ad if you can.

Then work out your true cost per delivered order. Here is an example with simple numbers:

- 100 orders from ads, with ad spend of 1,000.
- Cost per order looks like 10.
- 70 orders are delivered and paid, 30 are refused or never collected.
- Cost per delivered order is really 1,000 divided by 70, about 14.3.
- Add the courier fee paid on the 30 failed orders, and the real cost per sale is higher again.

Use this number, not the one in Ads Manager, to decide if a product or ad is profitable. Our [break even ROAS guide](/blog/break-even-roas) shows how to include refused orders in your target, and the [ROAS calculator](/tools/roas-calculator) does the math for you.

## How do you reduce refused orders?

Every point of delivery rate you gain is pure profit, because you already paid for the order. These steps help most stores:

1. **Confirm every order on WhatsApp or by phone.** A short message within minutes ("Hi, we received your order for the black bag, delivery tomorrow, total X, can you confirm?") catches fake numbers, mistakes and second thoughts before the parcel leaves.
2. **Show the total clearly.** Customers who are surprised by the delivery fee at the door refuse. Put the full amount on the product page, at checkout and in the confirmation.
3. **Deliver fast.** The longer the wait, the more people change their mind or buy elsewhere.
4. **Send a reminder before delivery.** A message on the day the courier goes out reduces "not available" failures.
5. **Match the ad to the product.** Heavily edited photos and exaggerated claims create refusals. Show the real product.
6. **Ask for a deposit on high value items.** For expensive orders, a small prepayment filters out people who are not serious.
7. **Watch for patterns.** If one area, product or ad has a much lower delivery rate, fix or stop it.

## How do you teach Meta who really pays?

Meta optimises for the event you choose. With COD, there are three ways to give it a better signal:

- **Send a delivered purchase event.** When the courier confirms payment, send a purchase event (or a custom "delivered" event) through the Conversions API with the customer's hashed phone number and email. Many Shopify apps and courier integrations can do this, or a developer can connect it.
- **Separate order and payment events.** Keep the website "order placed" event for reporting, and use the delivered event as the one you judge campaigns on.
- **Optimise for the delivered event once volume allows.** The delivered event arrives later and less often, so it needs enough volume to exit the [learning phase](/blog/meta-ads-learning-phase). Many stores start by optimising for orders and move to delivered purchases as they grow.

If orders come through WhatsApp instead of the website, the same logic applies. Our guide on [tracking WhatsApp sales from Meta ads](/blog/track-whatsapp-sales-meta-ads) explains how.

## Should you run click to WhatsApp ads for a COD store?

Often, yes. In markets where people prefer to message before they buy, [click to WhatsApp ads](/blog/click-to-whatsapp-ads) let you answer questions, confirm the address and close the order in one conversation. Delivery rates are often better because the customer has already spoken to a person. The trade off is that you need people, or automation, to reply quickly.

Many stores run both: website ads for simple products with a smooth checkout, and WhatsApp ads for higher value items or buyers with questions.

## What should a COD store check every week?

- Orders, delivered orders and delivery rate, by product and by ad.
- Cost per delivered order against your break even number.
- Courier fees paid on failed deliveries.
- Confirmation rate: how many orders were confirmed before shipping.
- Which areas or couriers have the most failures.

A simple spreadsheet is enough to start. What matters is that the decisions about ads are made on delivered sales, not on orders.

## Frequently asked questions

### Does offering cash on delivery increase conversions?

In markets where many shoppers do not use cards or do not yet trust online stores, it usually does. The extra orders only help if the delivery rate stays healthy, so confirm orders and track refusals.

### What is a good delivery rate for cash on delivery?

It varies a lot by country, product and price. Track your own rate per product and work to improve it, rather than comparing with a general figure.

### Can Meta optimise for delivered COD orders?

Yes, if you send a delivered purchase event through the Conversions API when payment is collected. It needs enough volume to learn, so many stores start with orders and switch later.

### Should I stop offering cash on delivery to avoid refusals?

Usually not. In COD markets, removing it can cut orders far more than refusals cost. A better approach is to confirm orders, show the full total and ask for a deposit only on high value items.

## Want help with this?

If you run a cash on delivery store and want ads judged on real, delivered sales, our [ecommerce team](/services/ecommerce) and [paid ads team](/services/paid-ads) can set up order confirmation, delivered purchase tracking and campaigns that learn from people who pay. [Book a free strategy call](/contact) or message us on WhatsApp.
