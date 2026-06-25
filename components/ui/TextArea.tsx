const TextArea = () => {
  return (
    <textarea
        name="motivation-letter"
        id="motivation-letter"
        placeholder="Motivasiya mektubu"
        className="rounded-[16px] px-6 py-4 border border-neutral-700 outline-none resize-none"
        cols={30}
        rows={10}
    />
  )
}

export default TextArea