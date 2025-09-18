import { Request, Response } from "express";
import { RemoveItemService } from "../../services/order/RemoveItemService";

class RemoveItemController {
  async handle(req: Request, res: Response) {
    const item_id = req.query.item_id as string;

    const removerItem = new RemoveItemService();

    const item = await removerItem.execute({
      item_id,
    });

    return res.json(item);
  }
}

export { RemoveItemController };
