import type{IUserInterface} from "../interface/IUserInterface";

export type UserTableProps = {
    users: IUserInterface[];
    allChecked: boolean;
    onCheckAll: () => void;
    onCheck: (id: any) => void;
    deleteUser:(id:any) => void
};