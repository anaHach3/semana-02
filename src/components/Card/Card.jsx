// Card da semana 01 refatorado: o Card.css virou classes do Tailwind
function Card({ titulo, descricao, imagem, children }) {
  return (
    <article className="overflow-hidden rounded-3xl border border-teal-100 bg-white shadow-lg shadow-teal-900/5 transition hover:-translate-y-1">
      {imagem && <img src={imagem} alt={titulo} className="aspect-[3/2] w-full object-cover" />}
      <div className="p-5">
        <h3 className="text-lg font-extrabold text-teal-900">{titulo}</h3>
        {descricao && <p className="mt-1 leading-relaxed text-slate-600">{descricao}</p>}
        {children && <div className="mt-4">{children}</div>}
      </div>
    </article>
  )
}

export default Card
