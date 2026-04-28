import { Request, Response } from "express";
import { WasteService } from "../services/WasteService";

export class WasteController {
  private wasteService: WasteService;

  constructor() {
    this.wasteService = new WasteService();
  }

  public classify = async (req: Request, res: Response): Promise<void> => {
    try {
      const { imageUrl, imageBase64 } = req.body;

      if (!imageUrl && !imageBase64) {
        res.status(400).json({
          error:
            "Please provide either imageUrl or imageBase64 in the request body.",
        });
        return;
      }

      const result = await this.wasteService.classifyWaste(
        imageUrl,
        imageBase64,
      );
      res.status(200).json(result);
    } catch (error: any) {
      console.error(
        "Error in WasteController.classify:",
        error.message || error,
      );
      res.status(500).json({
        error: "Failed to classify image",
        details: error.response?.data || error.message,
      });
    }
  };
}
