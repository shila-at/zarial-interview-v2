import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import type { ListItem } from "../../types";
import { useQueryParam } from "../../hooks";

export const useList = () => {

    const [listData, setListData] = useState<ListItem[] | []>([]);
    const [loading, setLoading] = useState(false);
    const [openModal, setOpenModal] = useState(false);
    const [page, setPage] = useState(1)

    const { remove } = useQueryParam()

    const PAGE_SIZE = 10



    const handleCloseModal = () => {
        setOpenModal(false);
        remove('postId')
    }

    const totalPages = Math.ceil(listData.length / PAGE_SIZE)

    const paginatedData = listData.slice(
        (page - 1) * PAGE_SIZE,
        page * PAGE_SIZE
    )

    const nextPage = () => {
        setPage((prev) => Math.min(prev + 1, totalPages))
    }

    const prevPage = () => {
        setPage((prev) => Math.max(prev - 1, 1))
    }


    useEffect(() => {
        const getData = () => {

            setLoading(true);

            axios({
                method: 'get',
                url: 'https://jsonplaceholder.typicode.com/posts',
            })
                .then((response) => {
                    setLoading(false);
                    setListData(response.data)
                }).catch((err) => {
                    toast.error(`${err?.status} - ${err?.code}`)
                });

        }

        getData()

    }, [])

    return {
        page,
        totalPages,
        listData: paginatedData,
        loading,
        openModal,
        nextPage,
        prevPage,
        setOpenModal,
        handleCloseModal,
    }
}
export const useDetail = (open: boolean) => {

    const [detail, setDetail] = useState<ListItem | null>(null);
    const [loading, setLoading] = useState(false);

    const { get } = useQueryParam();

    const id = get('postId');

    useEffect(() => {

        if (!open || !id) return

        const getData = () => {

            setLoading(true);

            axios({
                method: 'get',
                url: `https://jsonplaceholder.typicode.com/posts/${id}`,
            })
                .then((response) => {
                    setLoading(false);
                    setDetail(response.data)
                }).catch((err) => {
                    toast.error(`${err?.status} - ${err?.code}`)
                });

        }

        getData()

    }, [id, open])

    return {
        detail,
        loading,
        resetDetail: () => setDetail(null),
    }
}
