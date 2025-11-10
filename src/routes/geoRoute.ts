import express, { Request, Response } from "express";
import axios from "axios";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Geolocation
 *   description: IP-based location lookup
 */

/**
 * @swagger
 * /api/geo:
 *   get:
 *     summary: Get location details from an IP address
 *     tags: [Geolocation]
 *     parameters:
 *       - in: query
 *         name: ip
 *         schema:
 *           type: string
 *         required: false
 *         description: Optional IP address. If not provided, your public IP is used.
 *     responses:
 *       200:
 *         description: Successfully retrieved IP location
 *         content:
 *           application/json:
 *             example:
 *               country: India
 *               regionName: Kerala
 *               city: Kochi
 *               lat: 9.9312
 *               lon: 76.2673
 *               isp: Airtel Broadband
 *       400:
 *         description: Invalid request
 *       500:
 *         description: Server error
 */
router.get("/", async (req: Request, res: Response) => {
  try {
    const ip =
      (req.query.ip as string) ||
      (req.headers["x-forwarded-for"] as string)?.split(",")[0] ||
      req.socket.remoteAddress;

    const response = await axios.get(`http://ip-api.com/json/${ip}`);
    res.status(200).json(response.data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch IP details" });
  }
});

export default router;
