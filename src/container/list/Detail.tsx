
import { Modal } from '../../components'
import { useDetail } from './List.hooks'
import type { DetailProps } from './List.types'

export const Detail = ({ open, onClose }: DetailProps) => {

    const { detail, loading, resetDetail } = useDetail(open)

    return (
        <Modal
            open={open}
            onClose={() => {
                onClose();
                resetDetail()
            }}
            title={detail?.title ?? ''}
        >
            <p
                className='text-[#5A5A5A] font-semibold text-base'
            >
                {loading ? 'Loading...' : detail?.body}
            </p>
        </Modal>
    )
}
