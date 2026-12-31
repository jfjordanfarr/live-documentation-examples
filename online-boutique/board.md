# Unofficial map of Online Boutique

## Metadata
- Layer: 3

## Authored
### Purpose
Eleven small programs in five languages that are one shop together. Google made it to show how such a thing is run.

### Notes
Written on December 31, 2026 from the project's own documents and from its changes in git. The project did not make this map and does not endorse it. The programs speak over gRPC. This map found their lines by reading, on either side of a call, the name of the service it is for.

## Declared

### Things

#### `THE-WEB`
- Kind: the-web
- Holds: `customer`

#### `THE-SHOP`
- Kind: the-shop
- Holds: `frontend`, `checkout`, `cart`, `catalog`, `recommendation`, `ads`, `currency`, `payment`, `shipping`, `email`, `assistant`, `redis`

#### `WHAT-THEY-AGREED-ON`
- Kind: what-they-agreed-on
- Holds: `protos`

#### `HOW-IT-IS-RUN`
- Kind: how-it-is-run
- Holds: `kubernetes`, `kustomize`, `helm`

#### `AROUND-IT`
- Kind: around-it
- Holds: `load`, `workshop`

#### `customer`
- Kind: person
- About: Wants to buy sunglasses.

#### `frontend`
- Kind: site
- About: The pages of the shop. Go.
- From: `src/frontend`

#### `checkout`
- Kind: service
- About: Everything that happens after "Place order". Go.
- From: `src/checkoutservice`

#### `cart`
- Kind: service
- About: What somebody means to buy. C#.
- From: `src/cartservice`

#### `catalog`
- Kind: service
- About: What there is to buy. Go.
- From: `src/productcatalogservice`

#### `recommendation`
- Kind: service
- About: What else one might like. Python.
- From: `src/recommendationservice`

#### `ads`
- Kind: service
- About: A line of advertising. Java.
- From: `src/adservice`

#### `currency`
- Kind: service
- About: The price in one's own money. JavaScript.
- From: `src/currencyservice`

#### `payment`
- Kind: service
- About: Takes the money, or pretends to. JavaScript.
- From: `src/paymentservice`

#### `shipping`
- Kind: service
- About: What it costs to send. Go.
- From: `src/shippingservice`

#### `email`
- Kind: service
- About: Says thank you. Python.
- From: `src/emailservice`

#### `assistant`
- Kind: service
- About: Looks at a picture of a room and says what would suit it. Python.
- From: `src/shoppingassistantservice`

#### `redis`
- Kind: outside
- About: Where the carts are kept.

#### `protos`
- Kind: library
- About: Which questions each program answers, and in what words.
- From: `protos`

#### `kubernetes`
- Kind: tools
- About: What starts where, and how the parts reach each other.
- From: `kubernetes-manifests`

#### `kustomize`
- Kind: tools
- About: The same with changes.
- From: `kustomize`

#### `helm`
- Kind: tools
- About: The same, packed.
- From: `helm-chart`

#### `load`
- Kind: tests
- About: Pretends to be many customers.
- From: `src/loadgenerator`

#### `workshop`
- Kind: tools
- From: `.`

### Connections
- `customer` to `frontend` over `HTTP`
- `load` to `frontend` over `HTTP`
- `cart` to `redis`

## Legend
- `library` as cube
- `outside` as cube
- `person` as figure
- `service` as cube
- `site` as cube
- `tests` as cube
- `tools` as cube
- `the-web` as violet
- `the-shop` as orange
- `what-they-agreed-on` as green
- `how-it-is-run` as grey
- `around-it` as grey

## Layout
- `customer` at 2.0, 2.0
- `frontend` at 2.0, 8.5
- `checkout` at 6.2, 8.5
- `cart` at 10.4, 8.5
- `catalog` at 14.6, 8.5
- `recommendation` at 2.0, 13.9
- `ads` at 6.2, 13.9
- `currency` at 10.4, 13.9
- `payment` at 14.6, 13.9
- `shipping` at 2.0, 19.3
- `email` at 6.2, 19.3
- `assistant` at 10.4, 19.3
- `redis` at 14.6, 19.3
- `protos` at 20.5, 8.5
- `kubernetes` at 20.5, 2.0
- `kustomize` at 24.7, 2.0
- `helm` at 28.9, 2.0
- `load` at 20.5, 14.0
- `workshop` at 24.7, 14.0

## Stories

### Somebody buys sunglasses

1. `customer`: Somebody opens the shop. For this one page six of the programs have work to do.
2. `src/frontend/rpc.go`: The frontend has nothing of its own. It asks the catalog what there is, the currency service what it costs, the cart what is in it.
3. `frontend` to `catalog`: The catalog answers. It is written in Go, like the frontend, but it would make no difference if it were not.
4. `frontend` to `cart`: The cart is written in C#. The two agreed on the words beforehand, and that is all they know of each other.
5. `protos/demo.proto`: This is where they agreed. Every question that one of them can ask another stands in this one file.
6. `src/checkoutservice/main.go`: "Place order." Now the checkout asks six others, one after the other: cart, catalog, currency, shipping, payment, email.
7. `checkout` to `payment`: The payment service takes the card. It is only a show, so nothing is taken.
8. `checkout` to `email`: And at the end a Python program that knows nothing of cards is asked to write the mail. In this shop it only notes that it would have.

### How it came to be

#### June 2018

1. `THE-SHOP`: In June 2018 it is begun by several people at once, each in another language.

#### July 2018

2. `email`: The mail that says thank you.

#### August 2018

3. `ads`: And advertising, in Java, so that there are five languages.

#### April 2020

4. `frontend`: Until now it was called Hipster Shop. Now it is Online Boutique.

#### August 2022

5. `kustomize`: It can be run in many ways, with one part or another put in.

#### December 2022

6. `helm`: And be installed with one line.

#### April 2024

7. `assistant`: An assistant that looks at a picture of one's room.
