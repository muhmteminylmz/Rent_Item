<?php

namespace App\enums;

enum RentStatus: string
{
    case Pending = 'pending'; // Başvuru yapıldı ama onay bekliyor (isteğe bağlı)

    case Approved = 'approved';
    case Ongoing = 'ongoing'; // Kiralama aktif durumda
    case WaitingReturnApproval = 'waiting_return_approval'; // Kiracı teslim ettiğini bildirdi
    case Completed = 'completed'; // Kiralama tamamlandı, eşya teslim alındı
    case Cancelled = 'cancelled'; // Kiralama iptal edildi
    case Rejected = 'rejected'; // Kiralama talebi reddedildi (isteğe bağlı)

    public static function values(): array
    {
        return array_map(fn(self $status) => $status->value, self::cases());
    }
}
