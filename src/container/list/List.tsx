import { Button } from "../../components"
import { useQueryParam } from "../../hooks"
import { Detail } from "./Detail"
import { useList } from "./List.hooks"

export const List = () => {

    const {
        listData,
        loading,
        openModal,
        page,
        totalPages,
        nextPage,
        prevPage,
        setOpenModal,
        handleCloseModal
    } = useList()
    const { set } = useQueryParam()

    return (
        <>
            <Detail open={openModal} onClose={() => handleCloseModal()} />
            <div className="px-4 py-8 sm:px-8 lg:px-36 max-w-7xl mx-auto">
                <p
                    className='text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#4f6b69] mb-6 sm:mb-10'
                >
                    Posts
                </p>
                <div className="overflow-x-auto">
                    <div className="min-w-[720px] overflow-hidden rounded-2xl border border-[#62a8a6] shadow-sm">
                        <table className="w-full border-collapse text-sm">
                            {/* Header */}
                            <thead className="bg-[#e2f3f2] text-[#4f6b69]">
                                <tr>
                                    <th
                                        className='px-4 py-3 font-semibold text-lg'
                                    >ID</th>
                                    <th
                                        className='px-4 py-3 font-semibold text-lg'
                                    >
                                        Title
                                    </th>
                                    <th
                                        className='px-4 py-3 font-semibold text-lg'
                                    >
                                        Body
                                    </th>
                                    <th
                                        className='px-4 py-3 font-semibold text-lg'
                                    >
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            {/* Body */}
                            <tbody>
                                {Boolean(listData?.length) && listData.map(item => (
                                    <tr
                                        key={item.id}
                                        className="border-t border-[#62a8a6] hover:bg-[#f2fffe]"
                                    >
                                        <td
                                            className='px-4 py-3 text-[#5A5A5A] font-semibold text-base'
                                        >
                                            {item.id}
                                        </td>
                                        <td
                                            className='px-4 py-3 text-[#5A5A5A] font-semibold text-base'
                                        >
                                            {item.title.length > 15 ? `${item.title.slice(0, 15)} ...` : item.title}
                                        </td>
                                        <td
                                            className='px-4 py-3 text-[#5A5A5A] font-semibold text-base'
                                        >
                                            {item.body.length > 50 ? `${item.body.slice(0, 50)} ...` : item.body}
                                        </td>
                                        <td
                                            className='px-4 py-3 text-[#5A5A5A] font-semibold text-base'
                                        >
                                            <div className="flex justify-center gap-2">
                                                <Button
                                                    title="Detail"
                                                    colorStyle="success"
                                                    onClick={() => {
                                                        set('postId', item.id)
                                                        setOpenModal(true)
                                                    }}
                                                />
                                            </div>
                                        </td>
                                    </tr>
                                ))}

                                {(listData.length === 0 || loading) && (
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="py-6 text-center text-[#9B8C8C]"
                                        >
                                            {loading ? 'Loading...' : 'No data available'}
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-6 max-w-xs mx-auto">
                    <Button
                        title="Previous"
                        colorStyle="secondary"
                        disabled={page === 1}
                        onClick={prevPage}
                    />

                    <span className="text-sm font-medium text-[#4f6b69]">
                        Page {page} of {totalPages}
                    </span>

                    <Button
                        title="Next"
                        colorStyle="primary"
                        disabled={page === totalPages}
                        onClick={nextPage}
                    />
                </div>

            </div>
        </>
    )
}
