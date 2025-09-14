import { ApiProperty } from "@nestjs/swagger";

export class PlanResponse {
    @ApiProperty({
        example: '0tYL2NQkZ4Jwn3f51fTSG',
        description: 'Unique identifier for the plan'
    })
    public id: string;

    @ApiProperty({
        example: 'Premium',
        description: 'Name of the subscription plan'
    })
    public title: string;

    @ApiProperty({
        example: 'Full access to all features',
        description: 'Description of the subscription plan'
    })
    public description: string;

    @ApiProperty({
        example: ['Unlimited access to content', 'Priority support', 'Advanced analytics'],
        description: 'List of features included in the plan'
    })
    public features: string[];

    @ApiProperty({
        example: '0tYL2NQkZ4Jwn3f51fTSG',
        description: 'Unique identifier for the plan'
    })
    public id: string;

    @ApiProperty({
        example: '0tYL2NQkZ4Jwn3f51fTSG',
        description: 'Unique identifier for the plan'
    })
    public id: string;

    @ApiProperty({
        example: '0tYL2NQkZ4Jwn3f51fTSG',
        description: 'Unique identifier for the plan'
    })
    public id: string;


}