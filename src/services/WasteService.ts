import { ImaggaProvider } from "../providers/ImaggaProvider";
import { ImaggaTag, ClassificationResponse } from "../models/types";

export class WasteService {
  private imaggaProvider: ImaggaProvider;

  private readonly whiteBagTags = [
    "plastic",
    "paper",
    "glass",
    "cardboard",
    "metal",
    "bottle",
    "can",
    "box",
  ];
  private readonly greenBagTags = [
    "food",
    "fruit",
    "vegetable",
    "organic",
    "plant",
    "leaf",
    "apple",
    "banana",
    "meat",
  ];
  private readonly blackBagTags = [
    "tissue",
    "napkin",
    "toilet paper",
    "wrapper",
    "diaper",
    "dust",
    "dirty",
    "wrapper",
  ];

  constructor() {
    this.imaggaProvider = new ImaggaProvider();
  }

  public async classifyWaste(
    imageUrl?: string,
    imageBase64?: string,
  ): Promise<ClassificationResponse> {
    const response = await this.imaggaProvider.getTags(imageUrl, imageBase64);

    if (!response.result || !response.result.tags) {
      throw new Error("No tags returned from Imagga API");
    }

    const tags = response.result.tags;
    return this.mapTagsToCategory(tags);
  }

  private mapTagsToCategory(tags: ImaggaTag[]): ClassificationResponse {
    let highestConfidence = 0;
    let selectedCategory: ClassificationResponse["category"] = "Desconocido";
    let selectedColor: ClassificationResponse["color"] = "Gris";

    const detectedNames = tags.map((t) => t.tag.en.toLowerCase());

    for (const imaggaTag of tags) {
      const tagName = imaggaTag.tag.en.toLowerCase();

      if (this.whiteBagTags.includes(tagName)) {
        selectedCategory = "Aprovechables";
        selectedColor = "Blanco";
        highestConfidence = imaggaTag.confidence;
        break;
      } else if (this.greenBagTags.includes(tagName)) {
        selectedCategory = "Orgánicos";
        selectedColor = "Verde";
        highestConfidence = imaggaTag.confidence;
        break;
      } else if (this.blackBagTags.includes(tagName)) {
        selectedCategory = "No Aprovechables";
        selectedColor = "Negro";
        highestConfidence = imaggaTag.confidence;
        break;
      }
    }

    return {
      category: selectedCategory,
      color: selectedColor,
      confidence: highestConfidence,
      detectedTags: detectedNames.slice(0, 10),
    };
  }
}
