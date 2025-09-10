export default async function gamePageByID({ params }: { params : { id: string}}){
    const { id } = await params;
    const cleanId = decodeURIComponent(id);

    return <h1>game id: { cleanId } </h1>

}