/* eslint-disable prettier/prettier */
import { BaseEntity } from '../../base/entity/base';
import { Column, Entity } from 'typeorm';

/**
 * 天勤行情分析
 */
@Entity('tianqin_data')
export class TianqinDataEntity extends BaseEntity {
  @Column({ comment: '品种代码', unique: true })
  code: string;

  @Column({ comment: '品种名称', unique: true })
  name: string;

  @Column({ comment: '状态', dict: ['禁用', '启用'], default: 1 })
  status: number;

  @Column({ comment: '备注', length: 1000, nullable: true })
  remark: string;

  @Column({ comment: '是否关注（0/1）', default: 0, nullable: true })
  isFollow: number;

  @Column({ comment: '行情最新时间', nullable: true })
  marketTime: string;

  @Column({ comment: '主力合约代码', nullable: true })
  mainSymbol: string;

  @Column({ comment: '主力合约代码（不含交易所代码）', nullable: true })
  contractCode: string;

  @Column({ comment: '主力合约名称', nullable: true })
  contractName: string;

  @Column({ comment: '当前价格', type: 'decimal', precision: 12, scale: 2, nullable: true })
  price: number;

  @Column({ comment: '周趋势方向', nullable: true })
  weekTrendDirection: string;

  @Column({ comment: '周当前状态', nullable: true })
  weekTrendState: string;

  @Column({ comment: '周趋势方向2', nullable: true })
  weekTrendDirection2: string;

  @Column({ comment: '周KDJ信号', nullable: true })
  weekKdjSignal: string;

  @Column({ comment: '周KDJ-K值', type: 'decimal', precision: 10, scale: 2, nullable: true })
  weekKdjKValue: number;

  @Column({ comment: '周KDJ-D值', type: 'decimal', precision: 10, scale: 2, nullable: true })
  weekKdjDValue: number;

  @Column({ comment: '周KDJ-J值', type: 'decimal', precision: 10, scale: 2, nullable: true })
  weekKdjJValue: number;

  @Column({ comment: '日趋势方向', nullable: true })
  dayTrendDirection: string;

  @Column({ comment: '日当前状态', nullable: true })
  dayTrendState: string;

  @Column({ comment: '日趋势方向2', nullable: true })
  dayTrendDirection2: string;

  @Column({ comment: '日KDJ信号', nullable: true })
  dayKdjSignal: string;

  @Column({ comment: '日KDJ-K值', type: 'decimal', precision: 10, scale: 2, nullable: true })
  dayKdjKValue: number;

  @Column({ comment: '日KDJ-D值', type: 'decimal', precision: 10, scale: 2, nullable: true })
  dayKdjDValue: number;

  @Column({ comment: '日KDJ-J值', type: 'decimal', precision: 10, scale: 2, nullable: true })
  dayKdjJValue: number;

  @Column({ comment: '日CCI值', type: 'decimal', precision: 10, scale: 2, nullable: true })
  dayCciValue: number;

  @Column({ comment: '日RSI值', type: 'decimal', precision: 10, scale: 2, nullable: true })
  dayRsiValue: number;

  @Column({ comment: '日RSI穿越50（up/down）', nullable: true })
  dayRsiCross: string;

  @Column({ comment: '小时趋势方向', nullable: true })
  hourTrendDirection: string;

  @Column({ comment: '小时CCI值', type: 'decimal', precision: 10, scale: 2, nullable: true })
  hourCciValue: number;

  @Column({ comment: '交易设置', type: 'text', nullable: true })
  tradeSettings: string;

  @Column({ comment: '交易建议', type: 'text', nullable: true })
  tradeAdvice: string;
}
