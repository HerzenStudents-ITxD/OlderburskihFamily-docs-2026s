---
title: Events API
sidebar_position: 2
---

# Events API

---

## POST /users/login

```http
HTTP/1.1 200 OK
```

```json
{
  "username": "user",
  "password": "pass"
}
```

---

## GET /api/v1/events/

```http
HTTP/1.1 200 OK
```

```json
[
  {
    "id": 1,
    "eventType": "club",
    "eventDate": "12.01.2020",
    "title": "15-летие клуба",
    "image": "imageURL",
    "link": "linkURL"
  }
]
```

---

## POST /api/v1/events/

```http
HTTP/1.1 201 Created
```

```json
{
  "id": 2,
  "eventType": "club",
  "eventDate": "18.04.2019",
  "title": "Мосинские чтения",
  "image": "imageURL",
  "link": "linkURL"
}
```

---

## PUT /api/v1/events/2

```http
HTTP/1.1 200 OK
```

```json
{
  "eventType": "club",
  "eventDate": "21.11.2018",
  "title": "Первая конференция Олденбургского наследия",
  "image": "imageURL",
  "link": "linkURL"
}
```

---

## DELETE /api/v1/events/2

```http
HTTP/1.1 204 No Content
```

---

## GET /api/v1/events/ (museum)

```http
HTTP/1.1 200 OK
```

```json
[
  {
    "id": 3,
    "eventType": "museum",
    "eventDate": "29.11.2019",
    "title": "Вишневая вечеринка",
    "image": "imageURL",
    "link": "linkURL"
  }
]
```

---

## POST /api/v1/events/ (museum)

```http
HTTP/1.1 201 Created
```

```json
{
  "id": 4,
  "eventType": "museum",
  "eventDate": "17.08.2018",
  "title": "Сказки бабушки Куприянихи",
  "image": "imageURL",
  "link": "linkURL"
}
```

---

## PUT /api/v1/events/4

```http
HTTP/1.1 200 OK
```

```json
{
  "eventType": "museum",
  "eventDate": "13.06.2017",
  "title": "135-летие великой княгини Ольги Александровны",
  "image": "imageURL",
  "link": "linkURL"
}
```

---

## DELETE /api/v1/museumEvents/4

```http
HTTP/1.1 204 No Content
```

---

## GET /api/v1/exhibitionEvents/

```http
HTTP/1.1 200 OK
```

```json
[
  {
    "id": 5,
    "eventDate": "05.07.2019",
    "title": "Выставка «Умелые руки, волшебные нити»",
    "image": "imageURL",
    "link": "linkURL"
  }
]
```

---

## POST /api/v1/events/ (exhibition)

```http
HTTP/1.1 201 Created
```

```json
{
  "id": 6,
  "eventType": "exhibition",
  "eventDate": "21.03.2017",
  "title": "Дамские штучки",
  "image": "imageURL",
  "link": "linkURL"
}
```

---

## PUT /api/v1/events/6

```http
HTTP/1.1 200 OK
```

```json
{
  "eventType": "exhibition",
  "eventDate": "02.04.2014",
  "title": "Незабытые традиции: куколка моя",
  "image": "imageURL",
  "link": "linkURL"
}
```

---

## DELETE /api/v1/exhibitionEvents/6

```http
HTTP/1.1 204 No Content
```
