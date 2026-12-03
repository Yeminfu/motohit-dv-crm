import dbWorker from "@/db/dbWorker2";
import AuthedLayout from "@/utils/authedLayout";
import dayjs from "dayjs";

export default async function Page() {
  const res = await getOrders()
  return <>
    <AuthedLayout title={"Заказы"}>
      <table className="table table-sm w-auto table-bordered table-striped">
        <thead>
          <tr>
            <th>Номер заказа</th>
            <th>Клиент</th>
            <th>Создано</th>
            <th>Товары</th>
          </tr>
        </thead>
        <tbody>
          {res.map(order => <tr>
            <td># {order.id}</td>
            <td>
              <p style={{ whiteSpace: "pre-line" }}>
                {order.text}
              </p>
            </td>
            <td>{dayjs(order.created_at).format("DD-MM-YYYY HH:mm")}</td>
            <td>
              {(async () => {
                const orderLines = await getOrderLines(order.id);
                return <>
                  <table className="table table-sm w-auto table-bordered">
                    <thead>
                      <tr>
                        <th>Наименование</th>
                        <th>Цена</th>
                        <th>Количество</th>
                        <th>Сумма</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orderLines.map(orderLine => <tr>
                        <td>{orderLine.product_name}</td>
                        <td>{orderLine.price}</td>
                        <td>{orderLine.count}</td>
                        <td>{orderLine.summ}</td>
                      </tr>)}
                    </tbody>
                  </table>
                </>
              })()}
            </td>
          </tr>)}
        </tbody>
      </table>
      {/* <pre>{JSON.stringify(res, null, 2)}</pre> */}
    </AuthedLayout>
  </>
}

async function getOrders(): Promise<{
  id: number
  text: string
  created_at: Date
}[]> {
  const sql = `
      select
        id,
        text,
        created_at
      from motohit_dv.orders
      order by id desc;
    `;
  const { result } = await dbWorker(sql, []);
  return result;
}

async function getOrderLines(idOrder: number): Promise<{
  count: number
  product_name: string
  price: number
  summ: number
}[]> {
  const sql = `
    select
      ol.count,
      prod.product_name,
      prod.price,
      ol.count * prod.price as summ 
    from motohit_dv.ordersLine as ol
      inner join motohit_dv.products as prod on prod.id = ol.idProduct
    where
      ol.idOrder = ?
    ;
  `;
  const { result } = await dbWorker(sql, [idOrder]);
  return result;
}