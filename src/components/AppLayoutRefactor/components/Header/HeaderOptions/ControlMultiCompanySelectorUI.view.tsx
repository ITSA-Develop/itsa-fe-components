
import { Select, SelectProps } from "antd";
import { DeploymentUnitOutlined } from "@ant-design/icons";
import { useAppLayoutStore } from "../../store";
import {
  MOBILE_SELECT_WRAPPER_CLASSNAME,
  POPUP_STYLES,
} from "@/constants";

/** Fondo blanco para que la empresa se distinga del header rojo. */
const COMPANY_SELECT_CLASSNAME =
	'w-full min-w-0 text-xs [&_.ant-select-selector]:!h-8 [&_.ant-select-selector]:!px-2 [&_.ant-select-selector]:!bg-white [&_.ant-select-selector]:!border-white [&_.ant-select-selector]:!shadow-none [&_.ant-select-selection-item]:!flex [&_.ant-select-selection-item]:!items-center [&_.ant-select-selection-item]:!text-xs [&_.ant-select-selection-item]:!leading-[30px] [&_.ant-select-selection-item]:!text-black [&_.ant-select-selection-item]:!min-w-0 [&_.ant-select-selection-item]:!max-w-full [&_.ant-select-selection-item]:!overflow-hidden [&_.ant-select-selection-placeholder]:!text-xs [&_.ant-select-selection-placeholder]:!leading-[30px] [&_.ant-select-selection-placeholder]:!text-gray-700 [&_.ant-select-arrow]:!text-primary-700 hover:[&_.ant-select-selector]:!bg-white hover:[&_.ant-select-selector]:!border-white [&.ant-select-focused_.ant-select-selector]:!bg-white [&.ant-select-focused_.ant-select-selector]:!border-primary-600';

const COMPANY_SELECT_MOBILE_CLASSNAME =
	`${COMPANY_SELECT_CLASSNAME} [&_.ant-select-selector]:!px-0 [&_.ant-select-selection-item]:!flex [&_.ant-select-selection-item]:!items-center [&_.ant-select-selection-item]:!justify-center [&_.ant-select-selection-item]:!overflow-visible [&_.ant-select-selection-placeholder]:!inset-0 [&_.ant-select-selection-placeholder]:!flex [&_.ant-select-selection-placeholder]:!items-center [&_.ant-select-selection-placeholder]:!justify-center`;

const COMPANY_ICON_SRC =
	'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAMAAAAoLQ9TAAAAflBMVEXugo/jIzjmOUzzr7f///+0sLAtLCwREREmJiYZGRlvb2/sanjgABThCCDpWGn42d3b3t5WUlMAAABVVVXrYnHfAAfhABfqcn///P3Kyso9PDxMTEzypq/hGjDslJ+joaFjZGT64uXiDCThAhv//f3509j3x8z7+/viCiL4yM2v5UaHAAAAd0lEQVR4AbXKhRGEQBAF0Tnun67h7k7+CcJsGQRAl79qoofzBF7vz5f7/UlIpbSB6/m2gMIolpFMUmQ5Q0FlKESiZVUDTftvGwLX9YN0OnA0pmmKSfW9nLEc8TEesPbDhhTACebboe97dQEZx3LGaIHrhBChsccO4NUQ1h7cE3wAAAAASUVORK5CYII=';

const CompanyIcon = () => (
	<img src={COMPANY_ICON_SRC} alt="" width={16} height={16} className="h-4 w-4 shrink-0" />
);

const CompanySelectLabel = ({ text, showBadge }: { text: string; showBadge: boolean }) => (
	<span className="flex min-w-0 flex-1 items-center gap-1.5" style={{ color: '#1f2937' }} title={text}>
		{showBadge ? <CompanyIcon /> : null}
		<span className="min-w-0 flex-1 truncate text-[12px] font-bold" style={{ color: '#1f2937' }}>{text}</span>
	</span>
);

export interface ControlMultiCompanySelectorUIProps {
  loadingAppLayout: boolean;
}
export const ControlMultiCompanySelectorUI = ({ loadingAppLayout }: ControlMultiCompanySelectorUIProps) => {
  const { currentCompany, selectCompany, companyOptions } = useAppLayoutStore();
  const onSelect = (value: string) => {
    selectCompany(value);
  };

  const currentCompanyValue =
    currentCompany?.value !== undefined && currentCompany.value !== null
      ? String(currentCompany.value)
      : undefined;

  const labelRender: SelectProps['labelRender'] = ({ label }) => (
    <CompanySelectLabel text={String(label ?? '')} showBadge />
  );

  const labelRenderMobile: SelectProps['labelRender'] = ({ label }) => (
    <CompanySelectLabel text={String(label ?? '')} showBadge={false} />
  );

  const optionRender: SelectProps['optionRender'] = option => (
    <CompanySelectLabel text={String(option.label ?? '')} showBadge />
  );

  const selectProps = {
    options: companyOptions,
    // options: [{ label: 'IMPORTADORA TOMEBAMBA', value: '1' }, { label: 'VENTURE', value: '2' }],
    onChange: onSelect,
    value: currentCompanyValue,
    size: 'middle' as const,
    popupMatchSelectWidth: false,
    styles: POPUP_STYLES,
    optionRender,
    placeholder: <DeploymentUnitOutlined className="p-2" />,
    loading: loadingAppLayout,
  };
  if (companyOptions.length === 0) {
    return null;
  }

  return <div className="flex min-w-0 flex-1 flex-row">
    <div className="hidden min-w-[180px] max-w-[280px] flex-1 md:block">
      <Select
        className={COMPANY_SELECT_CLASSNAME}
        {...selectProps}
        labelRender={labelRender}
      />
    </div>
    <div className={MOBILE_SELECT_WRAPPER_CLASSNAME} style={{ width: 148 }}>
      <Select
        className={COMPANY_SELECT_MOBILE_CLASSNAME}
        {...selectProps}
        labelRender={labelRenderMobile}
        suffixIcon={null}
        placement="bottomRight"
      />
    </div>
  </div>;
};
