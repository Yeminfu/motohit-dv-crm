import dbWorker from "@/db/dbWorker2";
import AuthedLayout from "@/utils/authedLayout";

export default async function Page() {
    const res = await getOrders()
    return <>
        <AuthedLayout title={"Заказы"}>
            <pre>{JSON.stringify(res, null, 2)}</pre>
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
    `;
    const result = await dbWorker(sql, []);
    return result;
    console.log({ result });
}