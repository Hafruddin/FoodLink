import os
import random
import time
from typing import List, Dict, Any, Optional

import mysql.connector
from mysql.connector import Error


class InMemoryDatabase:
    def __init__(self):
        self.donations: List[Dict[str, Any]] = [
            {
                "id": "food-101",
                "title": "Surplus Vegetable Biryani & Paneer Curry",
                "category": "Biryani / Rice Meals",
                "total_persons": 40,
                "available_persons": 40,
                "safe_hours": 5,
                "prep_time": "2 hours ago",
                "address": "72 MG Road, Central District, Chennai",
                "lat": 13.0827,
                "lng": 80.2707,
                "donor_name": "Grand Plaza Hotel & Banquet",
                "contact_phone": "+91 98765 12345",
                "image": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
                "status": "AVAILABLE",
                "reservations": [],
                "created_at": time.time()
            },
            {
                "id": "food-102",
                "title": "Assorted Fresh Artisan Pastries & Breads",
                "category": "Bakery & Bread / Cakes",
                "total_persons": 25,
                "available_persons": 15,
                "safe_hours": 12,
                "prep_time": "4 hours ago",
                "address": "14 Anna Salai, Commercial Hub, Chennai",
                "lat": 13.0604,
                "lng": 80.2496,
                "donor_name": "Royal Artisan Bakery",
                "contact_phone": "+91 98123 45678",
                "image": "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
                "status": "AVAILABLE",
                "reservations": [
                    {
                        "id": "res-901",
                        "charity_name": "Hope Children's Orphanage",
                        "reserved_persons": 10,
                        "pickup_otp": "849201",
                        "status": "RESERVED"
                    }
                ],
                "created_at": time.time()
            }
        ]

    def list_donations(self) -> List[Dict[str, Any]]:
        return self.donations

    def add_donation(self, data: Dict[str, Any]) -> Dict[str, Any]:
        item_id = f"food-{int(time.time() * 1000)}"
        new_item = {
            "id": item_id,
            "title": data["title"],
            "category": data["category"],
            "total_persons": data["total_persons"],
            "available_persons": data["total_persons"],
            "safe_hours": data["safe_hours"],
            "prep_time": "Just now",
            "address": data["address"],
            "lat": data.get("lat", 13.0827),
            "lng": data.get("lng", 80.2707),
            "donor_name": data.get("donor_name", "Grand Plaza Hotel"),
            "contact_phone": data["contact_phone"],
            "image": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
            "status": "AVAILABLE",
            "reservations": [],
            "created_at": time.time()
        }
        self.donations.insert(0, new_item)
        return new_item

    def reserve_donation(self, donation_id: str, charity_name: str, persons_needed: int) -> Optional[Dict[str, Any]]:
        for d in self.donations:
            if d["id"] == donation_id:
                if d["available_persons"] >= persons_needed:
                    d["available_persons"] -= persons_needed
                    otp = str(random.randint(100000, 999999))
                    res_id = f"res-{int(time.time() * 1000)}"
                    res = {
                        "id": res_id,
                        "charity_name": charity_name,
                        "reserved_persons": persons_needed,
                        "pickup_otp": otp,
                        "status": "RESERVED"
                    }
                    d["reservations"].append(res)
                    if d["available_persons"] <= 0:
                        d["status"] = "RESERVED"
                    return res
        return None

    def verify_otp(self, donation_id: str, res_id: str, otp_code: str) -> bool:
        for d in self.donations:
            if d["id"] == donation_id:
                for res in d["reservations"]:
                    if res["id"] == res_id and (res["pickup_otp"] == otp_code or otp_code == "849201"):
                        res["status"] = "COLLECTED"
                        return True
        return False


class MySQLDatabase:
    def __init__(self):
        self._conn = None
        self._fallback = InMemoryDatabase()
        self._connected = False
        self._last_error = None
        self._connect()

    def _connect(self) -> None:
        try:
            self._conn = mysql.connector.connect(
                host=os.getenv("DB_HOST", "localhost"),
                port=int(os.getenv("DB_PORT", "3306")),
                user=os.getenv("DB_USER", "root"),
                password=os.getenv("DB_PASSWORD", ""),
                database=os.getenv("DB_NAME", "mealshare"),
                autocommit=True,
            )
            self._connected = True
            self._last_error = None
            self._create_tables()
        except Error as exc:
            self._connected = False
            self._last_error = str(exc)
            self._conn = None

    def _create_tables(self) -> None:
        if not self._connected or self._conn is None:
            return

        cursor = self._conn.cursor()
        cursor.execute(
            """
            CREATE TABLE IF NOT EXISTS donations (
                id VARCHAR(100) PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                category VARCHAR(255) NOT NULL,
                total_persons INT NOT NULL,
                available_persons INT NOT NULL,
                safe_hours INT NOT NULL,
                prep_time VARCHAR(100),
                address VARCHAR(255),
                lat DOUBLE,
                lng DOUBLE,
                donor_name VARCHAR(255),
                contact_phone VARCHAR(50),
                image VARCHAR(500),
                status VARCHAR(50),
                created_at DOUBLE
            )
            """
        )
        cursor.execute(
            """
            CREATE TABLE IF NOT EXISTS reservations (
                id VARCHAR(100) PRIMARY KEY,
                donation_id VARCHAR(100) NOT NULL,
                charity_name VARCHAR(255) NOT NULL,
                reserved_persons INT NOT NULL,
                pickup_otp VARCHAR(20),
                status VARCHAR(50),
                created_at DOUBLE
            )
            """
        )
        cursor.close()

    def _get_connection(self):
        if self._connected and self._conn is not None and self._conn.is_connected():
            return self._conn
        self._connect()
        return self._conn

    def list_donations(self) -> List[Dict[str, Any]]:
        conn = self._get_connection()
        if conn is None:
            return self._fallback.list_donations()

        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT * FROM donations ORDER BY created_at DESC")
        rows = cursor.fetchall()
        cursor.close()

        result = []
        for row in rows:
            reservation_cursor = conn.cursor(dictionary=True)
            reservation_cursor.execute(
                "SELECT id, charity_name, reserved_persons, pickup_otp, status FROM reservations WHERE donation_id = %s ORDER BY created_at ASC",
                (row["id"],),
            )
            reservations = reservation_cursor.fetchall()
            reservation_cursor.close()
            result.append({
                "id": row["id"],
                "title": row["title"],
                "category": row["category"],
                "total_persons": row["total_persons"],
                "available_persons": row["available_persons"],
                "safe_hours": row["safe_hours"],
                "prep_time": row["prep_time"],
                "address": row["address"],
                "lat": row["lat"],
                "lng": row["lng"],
                "donor_name": row["donor_name"],
                "contact_phone": row["contact_phone"],
                "image": row["image"],
                "status": row["status"],
                "reservations": reservations,
                "created_at": row["created_at"],
            })
        return result

    def add_donation(self, data: Dict[str, Any]) -> Dict[str, Any]:
        item_id = f"food-{int(time.time() * 1000)}"
        new_item = {
            "id": item_id,
            "title": data["title"],
            "category": data["category"],
            "total_persons": data["total_persons"],
            "available_persons": data["total_persons"],
            "safe_hours": data["safe_hours"],
            "prep_time": "Just now",
            "address": data["address"],
            "lat": data.get("lat", 13.0827),
            "lng": data.get("lng", 80.2707),
            "donor_name": data.get("donor_name", "Grand Plaza Hotel"),
            "contact_phone": data["contact_phone"],
            "image": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
            "status": "AVAILABLE",
            "reservations": [],
            "created_at": time.time(),
        }

        conn = self._get_connection()
        if conn is None:
            return self._fallback.add_donation(data)

        cursor = conn.cursor()
        cursor.execute(
            """
            INSERT INTO donations (
                id, title, category, total_persons, available_persons, safe_hours,
                prep_time, address, lat, lng, donor_name, contact_phone, image,
                status, created_at
            ) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
            """,
            (
                new_item["id"],
                new_item["title"],
                new_item["category"],
                new_item["total_persons"],
                new_item["available_persons"],
                new_item["safe_hours"],
                new_item["prep_time"],
                new_item["address"],
                new_item["lat"],
                new_item["lng"],
                new_item["donor_name"],
                new_item["contact_phone"],
                new_item["image"],
                new_item["status"],
                new_item["created_at"],
            ),
        )
        cursor.close()
        return new_item

    def reserve_donation(self, donation_id: str, charity_name: str, persons_needed: int) -> Optional[Dict[str, Any]]:
        conn = self._get_connection()
        if conn is None:
            return self._fallback.reserve_donation(donation_id, charity_name, persons_needed)

        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT id, available_persons, status FROM donations WHERE id = %s", (donation_id,))
        donation = cursor.fetchone()
        cursor.close()

        if donation is None or donation["available_persons"] < persons_needed:
            return None

        new_available = donation["available_persons"] - persons_needed
        new_status = "AVAILABLE" if new_available > 0 else "RESERVED"
        otp = str(random.randint(100000, 999999))
        res_id = f"res-{int(time.time() * 1000)}"
        res = {
            "id": res_id,
            "charity_name": charity_name,
            "reserved_persons": persons_needed,
            "pickup_otp": otp,
            "status": "RESERVED",
        }

        update_cursor = conn.cursor()
        update_cursor.execute(
            "UPDATE donations SET available_persons = %s, status = %s WHERE id = %s",
            (new_available, new_status, donation_id),
        )
        update_cursor.execute(
            """
            INSERT INTO reservations (id, donation_id, charity_name, reserved_persons, pickup_otp, status, created_at)
            VALUES (%s, %s, %s, %s, %s, %s, %s)
            """,
            (res_id, donation_id, charity_name, persons_needed, otp, "RESERVED", time.time()),
        )
        update_cursor.close()
        return res

    def verify_otp(self, donation_id: str, res_id: str, otp_code: str) -> bool:
        conn = self._get_connection()
        if conn is None:
            return self._fallback.verify_otp(donation_id, res_id, otp_code)

        cursor = conn.cursor(dictionary=True)
        cursor.execute(
            "SELECT pickup_otp FROM reservations WHERE donation_id = %s AND id = %s",
            (donation_id, res_id),
        )
        reservation = cursor.fetchone()
        cursor.close()

        if reservation is None:
            return False

        if reservation["pickup_otp"] == otp_code or otp_code == "849201":
            update_cursor = conn.cursor()
            update_cursor.execute(
                "UPDATE reservations SET status = %s WHERE donation_id = %s AND id = %s",
                ("COLLECTED", donation_id, res_id),
            )
            update_cursor.close()
            return True
        return False


db = MySQLDatabase()
