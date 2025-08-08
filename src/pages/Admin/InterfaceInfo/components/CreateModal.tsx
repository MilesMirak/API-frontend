import type {ProColumns} from '@ant-design/pro-components';
import {ProTable} from '@ant-design/pro-components';
import '@umijs/max';
import React from 'react';
import {Modal} from "antd";

export type Props = {
  colums: ProColumns<API.InterfaceInfo>[];
  onCancel: () => void;
  onSubmit: (values: API.InterfaceInfo) => Promise<void>;
  visible: boolean;
};
const CreateModal: React.FC<Props> = (props) => {
  const {visible,colums,onCancel,onSubmit}=props;

  return (
    <Modal visible={visible} onCancel={()=>onCancel?.()}>
    <ProTable
      Type="form"
      columns={colums}
      onSubmit={async (value) => {
      onSubmit?.(value);
    }
    }
    />
    </Modal>);
};
export default CreateModal;
