# Architecture Overview - Hostel Booking Application

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT SIDE                              │
│                    (http://localhost:5173)                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐      │
│  │   React UI   │───▶│ Redux Store  │───▶│ React Router │      │
│  │  Components  │    │   (State)    │    │   (Routes)   │      │
│  └──────────────┘    └──────────────┘    └──────────────┘      │
│         │                                                         │
│         ▼                                                         │
│  ┌──────────────────────────────────────────────────────┐       │
│  │              Custom Hooks Layer                       │       │
│  │  useAuth | useUsers | useHostels | useBookings       │       │
│  │  useReviews | useTransactions | usePayment           │       │
│  └──────────────────────────────────────────────────────┘       │
│         │                                                         │
│         ▼                                                         │
│  ┌──────────────────────────────────────────────────────┐       │
│  │              API Services Layer                       │       │
│  │  authService | userService | hostelService           │       │
│  │  bookingService | reviewService | transactionService │       │
│  └──────────────────────────────────────────────────────┘       │
│         │                                                         │
│         ▼                                                         │
│  ┌──────────────────────────────────────────────────────┐       │
│  │         Axios Instance (with interceptors)            │       │
│  │  - Auto JWT token injection                           │       │
│  │  - Auto 401 redirect                                  │       │
│  │  - Base URL: http://localhost:5000/api               │       │
│  └──────────────────────────────────────────────────────┘       │
│                                                                   │
└───────────────────────────┬───────────────────────────────────┘
                            │
                            │ HTTP/HTTPS
                            │ CORS Enabled
                            │
┌───────────────────────────▼───────────────────────────────────┐
│                         SERVER SIDE                             │
│                    (http://localhost:5000)                      │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────────────────────────────────────────────┐       │
│  │              Express.js Server                        │       │
│  │  - CORS configured for localhost:5173                │       │
│  │  - JSON body parser                                   │       │
│  │  - Cookie parser                                      │       │
│  │  - Morgan logger (dev)                                │       │
│  └──────────────────────────────────────────────────────┘       │
│         │                                                         │
│         ▼                                                         │
│  ┌──────────────────────────────────────────────────────┐       │
│  │              Middleware Layer                         │       │
│  │  - Authentication (JWT verify)                        │       │
│  │  - Authorization (role check)                         │       │
│  │  - Error handling                                     │       │
│  │  - File upload (Multer)                               │       │
│  └──────────────────────────────────────────────────────┘       │
│         │                                                         │
│         ▼                                                         │
│  ┌──────────────────────────────────────────────────────┐       │
│  │              Routes Layer                             │       │
│  │  /api/users |               │              │
│             │                               │          
│         │     lancer  Baoad        L                      │          │
│               ▼                           │        │
│       │                                    │              │
│   end (Vercel) Front Assets) ──▶(Staticrs ──▶ CDN    │
│  Use                                                     
│   ─┤──────────────────────────────────────────────────
├──────      │            tup    ction Se   Produ                ──────┐
│ ───────────────────────────────────────────────────
```
┌ture
t Architec# Deploymen
#rtrail)
Papeoggly/tion (Lggrega)
- Log acsalyti AnGooglealytics (t)
- An(UptimeRobo monitoring metilic)
- Up (New Reitoringnce monmaerforntry)
- Ptracking (Seror nded)
- Erion (Recommeoduct

### PrlsToo
- Redux Devr DevTools- Browseogging
le lonso- Clogger
gan HTTP or
- Melopment
### Dev
g & Loggingitorin
## Monks
tas async e fore queu
- Messagtsc asseatist
- CDN for s) (RediyerCaching la- tion
licaatabase repcing
- D balanay
- LoadI gatewSSR)
- APg (inendererver-side r
- Secturevices archit Microserancements
-Enhuture 
### Fnstance
ongoDB i- Single Mse access
ect databang
- Dirde renderi- Client-sile server)
kend (singthic bace
- MonolitecturArchi### Current s

derationity Consibil# Scala

#ngggi Request loddleware
-ling mior hand
- Errrnstenc/await pat
- Asyingoltion po
- Connecationmizery optig
- Quase indexinnd
- Datab## Backeing

# lazy load
- Imageersnded re-reOptimiz
- nagementor state ma- Redux fcaching
ry for t Quents
- Reacding compone
- Lazy loact RouterRea with e splittingntend
- Cod

### Fromizationsormance Opti

## Perfdetectionle cious fiary)
- Malige (Cloudinorafile stecure  Sits
-e size limn
- Filpe validatio
- File tycurityoad Se File Uplion

###SS prevent)
- Xon (MongoDBeventiion prinjection
- SQL at Input validuration
-nfigRS co
- CO secretsors fbleriaironment vaypt
- Envg with bcrd hashinsswor
- Paurity Data Sec
### on 401
gout- Auto-lo
andlingion hexpiratd
- Token acken b onntsed endpoitectd
- Pron frontend routes octe- Proteer, Admin)
nt, OwnStudentrol (coed access le-basRon
- enticatiouth-based a JWT
-zationri& Authontication 
### Authe
aturesurity Feecer

## SRendRailway/u/ckend: Herok Bafy
  -Vercel/Netliontend:  - Fred):** 
 g (SuggesttinHos- **Razorpay
 Gateway:** **Paymentnary
- ** Clouditorage:mage S**I-  Atlas
ongoDB Mse:**ataba **Dces
-ernal Servi### Ext.0

gan 1.10 Morgging:***Lo 2.8.5
- *ORS:** cors
- **C9.2y 2.** Razorpateway:ment Ga
- **Payry 1.41.0:** Cloudinaorage**Image St 1.4.5
-  Multer Upload:**3
- **File 2.4. bcryptjsng:**shiHa **Password 2)
-btoken 9.0.T (jsonwe:** JWthentication
- **Au8.0.3)goose goDB (Monase:** Montab **Da19.2
-4.Express.js ork:** amew
- **Fr* Node.jsRuntime:*- **Backend
7

### ite 7.1.Tool:** Vuild 23.24
- **BMotion 12. Framer mations:**
- **Ani* Yup 1.4.0n:**Validatiok 2.4.5
- *:** Formiling**Form Hand.0
- eact 0.460:** Lucide Rcons
- **ICSS 4.1.16ilwind :** Tayling- **UI Sts 1.6.5
:** Axiont **HTTP ClieM 7.9.5
-DO Router  Reacting:**ut
- **Rolkit 2.0.1oo:** Redux Tementte Manag.1
- **Sta9.1:** React 1rkwo
- **Framed
### Frontenogy Stack
nol# Tech
```

#essageccess mShow suus
    ↓
stating date book
Upord
    ↓saction recte tran  ↓
Creaure
  gnatrify si↓
Verify
    ayments/ve
POST /api/p↓ent()
    ifyPaym.vertServicepaymen
nt
    ↓etes paymecomplser ↓
Ukout
    orpay chec Raz   ↓
Open order_id
 ponse with
Res↓  create()
  pay.orders.  ↓
Razor  order
/create-ntsT /api/payme
POS()
    ↓createOrderice.paymentServ   ↓
mponent
 coaymentModal    ↓
Payment
 es pitiat
User inFlow
```ayment # 4. P```

##mages
ded iuploa↓
Display   
   with URLstel/profile
Update hos
    ↓URLs with image onse   ↓
Resp)
 er.upload(ploadary.u
cloudin  ↓ges()
  Imaploadr.uontrolleploadC↓
u
    s file processedlewareter midul    ↓
Mdata)
orm-ipart/fd (multoapi/upl
POST /as()
    ↓geploadImaoadService.u
upl
    ↓mponentoadModal coageUpl
    ↓
Ims image filer selectow
```
Use Upload Flge
### 3. Ima``

`s messageuccesow s ↓
Sh   l state
e locaatUpd
data
    ↓g bookinnse with espo    ↓
RB
e() → MongoDing.creat
Book   ↓ooking()
 reateB.crollerngCont  ↓
booki token
  are verifiesiddlewth m
    ↓
Auken)h JWT towiti/bookings (OST /ap  ↓
P)
  Booking(reateingService.c ↓
bookponent
   gModal com↓
Bookintes
    & da hostel  selects`
Student
``king Flowate Boo## 2. Cre

#shboard
```daedirect to ↓
R    nfo')
'userIsetItem(rage.calSto
    ↓
lodatedre upedux sto
    ↓
R + user datath tokenwiponse  ↓
Resken)
   
jwt.sign(to   ↓password)
 re(mpabcrypt.coB
    ↓
) → MongoDe(ser.findOn↓
UUser()
    ller.loginrControuse
    ↓
s/logini/user
POST /ap
    ↓()gine.loServicauth
    ↓
 componentgenPa   ↓
Logis
 tialers credenser entFlow
```
Uogin User L1. # les

##w Examp
## Data Flo
────┘
```─────────────────────────────────────────────────────────    │
└────                                                              │      │
┘     ───────  └────────┘──────────└─────────┘  ──── │
│  └────          │              │    │            │ase)  │ │  │  (Datab       │
   Payments)  │  │  │  (  (Images)   │  │  Atlas     │
│  │          │  y    Razorpay  │  │ naroudi  │  │  CloDB  │   Mong
│        │    ──────────┐┌─────────┐  ──────────────┐  ┌────  ┌─────     │
│                                                              ┤
│────────────────────────────────────────────────────────────────
├─  │                         S   SERVICE EXTERNAL                ──┐
│   ────────────────────────────────────────────────────────────▼
┌───        │
   ┘
         ────────────────────────────────────────────────────┼───────└───  │
                                                    │             │
│ ────┘     ─────────────────────────────────────────────  └─────    │
│              │                        s)e Schemaongoos  (M
│  │  │   │  ction      saTran Review | oking |stel | Boser | Ho│
│  │  U        │                         els Layer   od  M         
│  │       │──┐   ─────────────────────────────────────────────
│  ┌───────│                                                             ▼     │
│                                                         │    
│        │──┘    ───────────────────────────────────────────────────
│  └─       │          │                    formatting  se  - Respon │
│  │            │                            lidationt va  - Reques │
│  │    │                                ogic        l - Business
│  │       ││              r           aye Llersol   Contr         
│  │      │───────┐   ─────────────────────────────────────────┌──────     │
│                                                      ▼    │          │
                                                       │    │
│  ──┘       ────────────────────────────────────────────── └──────│
│  │                                              oad  api/upl  │
│  │  /│     ents    api/paymns | /transactioapi/iews | //rev/api  │
│  │  │             ings  /api/bookls | /api/hoste