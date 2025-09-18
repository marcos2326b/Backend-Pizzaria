import prismaClient from "../../prisma";

interface DetailRequest {
  order_id: string;
}

class DetailOrderService {
  async execute({ order_id }: DetailRequest) {
    const orders = await prismaClient.item.findMany({
      where: {
        order_id: order_id,
      },
      include:{
        product:{
          select:{
            id:true,
            name:true,
            price:true,
            description:true,
            banner:true,
            category_id:true
          }
        },
        order:{
          select:{
            id:true,
            table:true,
            name:true,
            draft:true,
            status:true
          }
        }
      }
    });
    return orders;
  }
}

export { DetailOrderService };
