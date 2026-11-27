# Entity Relationship Diagram (ERD) FishTrack

ERD FishTrack menggambarkan struktur database untuk mengelola alur bahan baku perikanan mulai dari supplier hingga proses produksi menjadi produk akhir.

Database terdiri dari 6 tabel utama dan 5 relasi Foreign Key.

```mermaid
flowchart TB

    S["SUPPLIERS<br/>----------------<br/>PK id : uuid<br/>name : varchar<br/>phone : varchar<br/>address : text<br/>status : varchar<br/>created_at : timestamp<br/>updated_at : timestamp"]

    RM["RAW MATERIALS<br/>----------------<br/>PK id : uuid<br/>FK supplier_id : uuid<br/>fish_type : varchar<br/>quantity : numeric<br/>unit : varchar<br/>quality : varchar<br/>harvest_date : date<br/>created_at : timestamp<br/>updated_at : timestamp"]

    R["RECEIPTS<br/>----------------<br/>PK id : uuid<br/>receipt_code : varchar<br/>FK raw_material_id : uuid<br/>received_quantity : numeric<br/>received_at : timestamp<br/>status : varchar<br/>notes : text<br/>created_at : timestamp<br/>updated_at : timestamp"]

    SB["SORTING BATCHES<br/>----------------<br/>PK id : uuid<br/>FK receipt_id : uuid<br/>grade : varchar<br/>quantity : numeric<br/>sorted_at : timestamp<br/>notes : text<br/>created_at : timestamp<br/>updated_at : timestamp"]

    PB["PRODUCTION BATCHES<br/>----------------<br/>PK id : uuid<br/>production_code : varchar<br/>FK sorting_batch_id : uuid<br/>FK product_id : uuid<br/>quantity_used : numeric<br/>quantity_produced : numeric<br/>production_date : date<br/>status : varchar<br/>notes : text<br/>created_at : timestamp<br/>updated_at : timestamp"]

    P["PRODUCTS<br/>----------------<br/>PK id : uuid<br/>name : varchar<br/>category : varchar<br/>unit : varchar<br/>description : text<br/>status : varchar<br/>created_at : timestamp<br/>updated_at : timestamp"]

    S -->|"1 : N"| RM
    RM -->|"1 : N"| R
    R -->|"1 : N"| SB
    SB -->|"1 : N"| PB
    P -->|"1 : N"| PB

    style S fill:#D6EAF8,stroke:#1565C0,color:#123456,stroke-width:3px
    style RM fill:#D5F5E3,stroke:#16803C,color:#123B22,stroke-width:3px
    style R fill:#FCF3CF,stroke:#B7950B,color:#594600,stroke-width:3px
    style SB fill:#FADBD8,stroke:#C0392B,color:#641E16,stroke-width:3px
    style PB fill:#E8DAEF,stroke:#7D3C98,color:#4A235A,stroke-width:3px
    style P fill:#D4E6F1,stroke:#2874A6,color:#154360,stroke-width:3px
```

## Keterangan

- PK (Primary Key): identitas unik pada setiap tabel.
- FK (Foreign Key): kolom penghubung antartabel.
- 1 : N: satu data induk dapat berhubungan dengan banyak data pada tabel berikutnya.

## Jumlah Struktur Database

- Total tabel: 6
- Total Primary Key: 6
- Total Foreign Key: 5
- Database: PostgreSQL (Supabase)

```

```
